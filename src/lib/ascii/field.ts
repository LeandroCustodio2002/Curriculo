import { getContext2d, setupCanvas } from './canvas';
import { FONT_FAMILY, RAMP } from './constants';
import { markDirty, type Layer } from './loop';
import { glowAt, pointer, rippleAt, ripples } from './pointer';

export interface FieldLayer extends Layer {
    destroy(): void;
}

const CELL = 16;

/** Campo de fundo: onda de caracteres com ondulação em volta do cursor e dos cliques. */
export function createFieldLayer(canvas: HTMLCanvasElement): FieldLayer {
    const ctx = getContext2d(canvas);
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        setupCanvas(canvas, ctx, width, height);
        ctx.font = '12px ' + FONT_FAMILY;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        cols = Math.ceil(width / CELL);
        rows = Math.ceil(height / CELL);
        markDirty();
    }

    window.addEventListener('resize', resize);
    resize();

    return {
        render(time, accent) {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgb(' + accent.r + ',' + accent.g + ',' + accent.b + ')';

            const t = time / 1000;
            const strength = pointer.strength;
            const radius = 170;
            const top = RAMP.length - 2;

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const cx = x * CELL + CELL / 2;
                    const cy = y * CELL + CELL / 2;

                    const wave =
                        Math.sin(x * 0.16 + t * 0.7) * Math.cos(y * 0.21 - t * 0.5) +
                        Math.sin((x - y) * 0.06 + t * 0.35);
                    const base = (wave + 2) / 4;
                    let v = base * base * 0.35;

                    if (strength > 0.01) {
                        const hit = glowAt(pointer.x, pointer.y, cx, cy, radius);
                        if (hit) v += hit.k * strength * (0.55 + 0.45 * Math.sin(hit.distance * 0.09 - t * 7));
                    }

                    if (ripples.length) v += rippleAt(cx, cy, time).k * 0.9;

                    if (v < 0.06) continue;
                    v = Math.min(1, v);

                    ctx.globalAlpha = v * 0.5;
                    ctx.fillText(RAMP[1 + Math.round(v * top)], cx, cy);
                }
            }

            ctx.globalAlpha = 1;
        },

        destroy() {
            window.removeEventListener('resize', resize);
        },
    };
}
