import { RIPPLE_MAX, RIPPLE_MS, RIPPLE_SPEED, RIPPLE_WIDTH } from './constants';

interface Ripple {
    x: number;
    y: number;
    start: number;
}

export interface Hit {
    distance: number;
    k: number;
    dx: number;
    dy: number;
}

/** Ponteiro em coordenadas da viewport; `strength` suaviza a entrada e a saída do efeito. */
export const pointer = { x: 0, y: 0, inside: false, strength: 0 };

/** Ondas disparadas pelos cliques, também em coordenadas da viewport. */
export const ripples: Ripple[] = [];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function trackPointer(event: PointerEvent) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.inside = true;
}

function onPointerDown(event: PointerEvent) {
    trackPointer(event);
    if (reduceMotion.matches) return;
    ripples.push({ x: event.clientX, y: event.clientY, start: performance.now() });
    if (ripples.length > RIPPLE_MAX) ripples.shift();
}

function releasePointer(event: PointerEvent) {
    // No toque o efeito some quando o dedo sai da tela; no mouse ele continua.
    if (event.pointerType !== 'mouse') pointer.inside = false;
}

function leave() {
    pointer.inside = false;
}

function onMouseOut(event: MouseEvent) {
    if (!event.relatedTarget) pointer.inside = false;
}

/** Liga os eventos de ponteiro na janela; devolve a função que desliga. */
export function listenPointer(): () => void {
    window.addEventListener('pointermove', trackPointer, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    window.addEventListener('blur', leave);
    window.addEventListener('mouseout', onMouseOut);

    return () => {
        window.removeEventListener('pointermove', trackPointer);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', releasePointer);
        window.removeEventListener('pointercancel', releasePointer);
        window.removeEventListener('blur', leave);
        window.removeEventListener('mouseout', onMouseOut);
    };
}

/** Atualiza a suavização do ponteiro e descarta ondas que já terminaram. */
export function stepPointer(time: number) {
    pointer.strength += ((pointer.inside ? 1 : 0) - pointer.strength) * 0.12;
    while (ripples.length && time - ripples[0].start > RIPPLE_MS) ripples.shift();
}

export function glowAt(px: number, py: number, cx: number, cy: number, radius: number): Hit | null {
    const dx = cx - px;
    const dy = cy - py;
    const d2 = dx * dx + dy * dy;
    if (d2 >= radius * radius) return null;
    const distance = Math.sqrt(d2);
    return { distance, k: 1 - distance / radius, dx, dy };
}

// Reaproveitado a cada chamada para não alocar milhares de objetos por quadro.
const rippleHit = { k: 0, dx: 0, dy: 0 };

/** Soma das ondas de clique num ponto da viewport: intensidade e direção (para fora do centro). */
export function rippleAt(vx: number, vy: number, time: number) {
    rippleHit.k = 0;
    rippleHit.dx = 0;
    rippleHit.dy = 0;

    for (const ripple of ripples) {
        const age = time - ripple.start;
        if (age < 0 || age > RIPPLE_MS) continue;

        const dx = vx - ripple.x;
        const dy = vy - ripple.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const ring = 1 - Math.abs(distance - age * RIPPLE_SPEED) / RIPPLE_WIDTH;
        if (ring <= 0) continue;

        const k = ring * (1 - age / RIPPLE_MS);
        rippleHit.k += k;
        rippleHit.dx += (dx / (distance || 1)) * k;
        rippleHit.dy += (dy / (distance || 1)) * k;
    }

    rippleHit.k = Math.min(1, rippleHit.k);
    return rippleHit;
}
