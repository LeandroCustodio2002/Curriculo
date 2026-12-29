import { FRAME_MS } from './constants';
import { listenPointer, pointer, stepPointer } from './pointer';

export interface Rgb {
    r: number;
    g: number;
    b: number;
}

/** Camada desenhada pelo loop compartilhado. */
export interface Layer {
    render(time: number, accent: Rgb, animate: boolean): void;
    /** Chamado quando `render` lança (ex.: canvas "tainted"); a camada sai do loop. */
    onError?(error: unknown): void;
}

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const layers = new Set<Layer>();

let accent = readAccent();
let dirty = true;
let last = 0;
let frameId = 0;
let teardown: (() => void) | null = null;

function readAccent(): Rgb {
    const value = getComputedStyle(root).getPropertyValue('--accent').trim();
    const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(value);
    if (!match) return { r: 255, g: 176, b: 0 };
    return { r: parseInt(match[1], 16), g: parseInt(match[2], 16), b: parseInt(match[3], 16) };
}

/** Pede um novo quadro quando o movimento reduzido está ativo (o desenho fica estático). */
export function markDirty() {
    dirty = true;
}

function renderAll(time: number, animate: boolean) {
    for (const layer of layers) {
        try {
            layer.render(time, accent, animate);
        } catch (error) {
            layers.delete(layer);
            layer.onError?.(error);
        }
    }
}

function frame(time: number) {
    frameId = requestAnimationFrame(frame);

    // Com movimento reduzido, desenha um quadro estático só quando algo muda.
    if (reduceMotion.matches) {
        if (!dirty) return;
        pointer.strength = 0;
        renderAll(0, false);
        dirty = false;
        return;
    }

    if (time - last < FRAME_MS) return;
    last = time;

    stepPointer(time);
    renderAll(time, true);
}

function start() {
    const stopPointer = listenPointer();
    const observer = new MutationObserver(() => {
        accent = readAccent();
        dirty = true;
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    reduceMotion.addEventListener('change', markDirty);

    accent = readAccent();
    dirty = true;
    frameId = requestAnimationFrame(frame);

    teardown = () => {
        cancelAnimationFrame(frameId);
        stopPointer();
        observer.disconnect();
        reduceMotion.removeEventListener('change', markDirty);
    };
}

/** Adiciona uma camada ao loop (que liga sozinho na primeira); devolve a função que remove. */
export function addLayer(layer: Layer): () => void {
    layers.add(layer);
    if (!teardown) start();
    dirty = true;

    return () => {
        layers.delete(layer);
        if (layers.size === 0 && teardown) {
            teardown();
            teardown = null;
        }
    };
}
