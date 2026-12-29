import { getContext2d, setupCanvas } from './canvas';
import { FONT_FAMILY, RAMP } from './constants';
import { markDirty, type Layer } from './loop';
import { glowAt, pointer, rippleAt, ripples } from './pointer';
import type { ImageSource } from './source';

export interface BannerLayer extends Layer {
    destroy(): void;
}

/** Banner: a imagem amostrada numa grade de caracteres. */
export function createBannerLayer(
    container: HTMLElement,
    canvas: HTMLCanvasElement,
    source: ImageSource,
): BannerLayer {
    const ctx = getContext2d(canvas);
    const sample = document.createElement('canvas');
    const sampleCtx = getContext2d(sample, { willReadFrequently: true });

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cellW = 0;
    let cellH = 0;

    function resize() {
        const rect = container.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        setupCanvas(canvas, ctx, width, height);

        const fontSize = width < 600 ? 8 : 10;
        ctx.font = fontSize + 'px ' + FONT_FAMILY;
        ctx.textBaseline = 'top';
        cellW = ctx.measureText('M').width;
        cellH = fontSize;
        cols = Math.ceil(width / cellW);
        rows = Math.ceil(height / cellH);
        sample.width = cols;
        sample.height = rows;
        markDirty();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    return {
        render(time, accent, animate) {
            if (!cols || !rows) return;

            // Fora da tela não há o que desenhar.
            const rect = canvas.getBoundingClientRect();
            if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;

            // Recorte "cover": mesma proporção do banner, centralizado.
            const targetAspect = (cols * cellW) / (rows * cellH);
            let sw = source.width;
            let sh = source.height;
            if (sw / sh > targetAspect) sw = sh * targetAspect;
            else sh = sw / targetAspect;
            const sx = (source.width - sw) / 2;
            const sy = (source.height - sh) / 2;

            sampleCtx.drawImage(source.frameAt(time), sx, sy, sw, sh, 0, 0, cols, rows);
            const data = sampleCtx.getImageData(0, 0, cols, rows).data;

            ctx.fillStyle = '#07090c';
            ctx.fillRect(0, 0, width, height);

            const px = pointer.x - rect.left;
            const py = pointer.y - rect.top;
            const radius = Math.max(90, width * 0.09);
            const strength = pointer.strength;
            // Faixa de brilho que atravessa o banner na diagonal.
            const sweep = ((time / 6000) % 1.6) - 0.3;
            const top = RAMP.length - 1;

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const i = (y * cols + x) * 4;
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    // Curva gama: realça os tons escuros, comuns em fotos de fundo.
                    let lum = Math.pow((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, 0.6);

                    const diag = (x / cols + (y / rows) * 0.5) / 1.5;
                    const band = animate ? Math.max(0, 1 - Math.abs(diag - sweep) / 0.08) : 0;

                    let cx = x * cellW;
                    let cy = y * cellH;
                    let glow = 0;

                    if (strength > 0.01) {
                        const hit = glowAt(px, py, cx + cellW / 2, cy + cellH / 2, radius);
                        if (hit) {
                            glow = hit.k * strength;
                            // Empurra os caracteres para longe do cursor.
                            const push = (glow * 8) / (hit.distance || 1);
                            cx += hit.dx * push;
                            cy += hit.dy * push;
                        }
                    }

                    if (ripples.length) {
                        const wave = rippleAt(rect.left + cx + cellW / 2, rect.top + cy + cellH / 2, time);
                        if (wave.k > 0) {
                            glow = Math.min(1, glow + wave.k);
                            cx += wave.dx * 10;
                            cy += wave.dy * 10;
                        }
                    }

                    lum = Math.min(1, lum * (1 + band * 0.6) + glow * 0.55);
                    let index = Math.round(lum * top);
                    if (glow > 0.15 && Math.random() < glow * 0.5) {
                        index = Math.ceil(top / 2) + Math.floor(Math.random() * (top / 2));
                    }
                    if (index === 0) continue;

                    const light = 1.25 + band * 0.7;
                    const mix = Math.min(1, glow * 0.9);
                    const fr = Math.min(255, r * light) * (1 - mix) + accent.r * mix;
                    const fg = Math.min(255, g * light) * (1 - mix) + accent.g * mix;
                    const fb = Math.min(255, b * light) * (1 - mix) + accent.b * mix;

                    ctx.fillStyle = 'rgb(' + (fr | 0) + ',' + (fg | 0) + ',' + (fb | 0) + ')';
                    ctx.fillText(RAMP[index], cx, cy);
                }
            }
        },

        destroy() {
            resizeObserver.disconnect();
        },
    };
}
