export function setupCanvas(
    canvas: HTMLCanvasElement,
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

export function getContext2d(canvas: HTMLCanvasElement, options?: CanvasRenderingContext2DSettings) {
    const ctx = canvas.getContext('2d', options);
    if (!ctx) throw new Error('Canvas 2D indisponível');
    return ctx;
}
