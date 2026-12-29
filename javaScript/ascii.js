// Banner em ASCII (imagem ou GIF) e campo de caracteres que reage ao mouse em todo o site.
(function () {
    const RAMP = ' .:-=+*#%@';
    const FONT_FAMILY = 'ui-monospace, Menlo, Consolas, "Courier New", monospace';
    const FRAME_MS = 1000 / 30;
    const GIF_MAX_WIDTH = 480;
    const RIPPLE_MS = 1400;
    const RIPPLE_SPEED = 0.75;
    const RIPPLE_WIDTH = 55;
    const RIPPLE_MAX = 6;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Ponteiro em coordenadas da viewport; `strength` suaviza a entrada e a saída do efeito.
    const pointer = { x: 0, y: 0, inside: false, strength: 0 };
    // Ondas disparadas pelos cliques, também em coordenadas da viewport.
    const ripples = [];

    function trackPointer(event) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.inside = true;
    }

    function releasePointer(event) {
        // No toque o efeito some quando o dedo sai da tela; no mouse ele continua.
        if (!event || event.pointerType !== 'mouse') pointer.inside = false;
    }

    window.addEventListener('pointermove', trackPointer, { passive: true });
    window.addEventListener('pointerdown', function (event) {
        trackPointer(event);
        if (reduceMotion.matches) return;
        ripples.push({ x: event.clientX, y: event.clientY, start: performance.now() });
        if (ripples.length > RIPPLE_MAX) ripples.shift();
    }, { passive: true });
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    window.addEventListener('blur', function () { pointer.inside = false; });
    window.addEventListener('mouseout', function (event) {
        if (!event.relatedTarget) pointer.inside = false;
    });

    let accent = readAccent();
    let dirty = true;

    new MutationObserver(function () {
        accent = readAccent();
        dirty = true;
    }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    function readAccent() {
        const value = getComputedStyle(root).getPropertyValue('--accent').trim();
        const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(value);
        if (!match) return { r: 0, g: 184, b: 230 };
        return { r: parseInt(match[1], 16), g: parseInt(match[2], 16), b: parseInt(match[3], 16) };
    }

    function setupCanvas(canvas, ctx, width, height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function glowAt(px, py, cx, cy, radius) {
        const dx = cx - px;
        const dy = cy - py;
        const d2 = dx * dx + dy * dy;
        if (d2 >= radius * radius) return null;
        const distance = Math.sqrt(d2);
        return { distance: distance, k: 1 - distance / radius, dx: dx, dy: dy };
    }

    // Soma das ondas de clique num ponto da viewport: intensidade e direção (para fora do centro).
    const rippleHit = { k: 0, dx: 0, dy: 0 };

    function rippleAt(vx, vy, time) {
        rippleHit.k = 0;
        rippleHit.dx = 0;
        rippleHit.dy = 0;

        for (let i = 0; i < ripples.length; i++) {
            const ripple = ripples[i];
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

    /* ----------------------------------------------------------------------
       Fontes de imagem
       ---------------------------------------------------------------------- */
    function loadImage(src) {
        return new Promise(function (resolve, reject) {
            const img = new Image();
            img.decoding = 'async';
            img.onload = function () { resolve(img); };
            img.onerror = reject;
            img.src = src;
        });
    }

    // Com ImageDecoder (Chrome, Edge, Firefox) cada quadro do GIF vira um bitmap reduzido
    // com a sua duração, e a animação segue o tempo do próprio GIF.
    async function loadGifFrames(src) {
        const response = await fetch(src);
        const decoder = new ImageDecoder({ data: await response.arrayBuffer(), type: 'image/gif' });
        await decoder.tracks.ready;
        await decoder.completed;

        const frames = [];
        const count = decoder.tracks.selectedTrack.frameCount;

        for (let i = 0; i < count; i++) {
            const frame = (await decoder.decode({ frameIndex: i })).image;
            const scale = Math.min(1, GIF_MAX_WIDTH / frame.displayWidth);
            const bitmap = await createImageBitmap(frame, {
                resizeWidth: Math.max(1, Math.round(frame.displayWidth * scale)),
                resizeHeight: Math.max(1, Math.round(frame.displayHeight * scale)),
                resizeQuality: 'medium'
            });
            // `duration` vem em microssegundos.
            frames.push({ bitmap: bitmap, duration: Math.max(20, (frame.duration || 100000) / 1000) });
            frame.close();
        }

        decoder.close();
        return frames;
    }

    function framesSource(frames) {
        const total = frames.reduce(function (sum, frame) { return sum + frame.duration; }, 0);

        return {
            width: frames[0].bitmap.width,
            height: frames[0].bitmap.height,
            frameAt: function (time) {
                let t = time % total;
                for (let i = 0; i < frames.length; i++) {
                    if (t < frames[i].duration) return frames[i].bitmap;
                    t -= frames[i].duration;
                }
                return frames[frames.length - 1].bitmap;
            }
        };
    }

    async function createSource(src) {
        const isGif = /\.gif($|[?#])/i.test(src);

        if (isGif && 'ImageDecoder' in window) {
            try {
                if (await ImageDecoder.isTypeSupported('image/gif')) {
                    const frames = await loadGifFrames(src);
                    if (frames.length) return framesSource(frames);
                }
            } catch (e) {
                /* Cai para o <img> abaixo. */
            }
        }

        // Sem ImageDecoder, desenhar o <img> pega o quadro atual do GIF (Chrome e Firefox);
        // no Safari fica só o primeiro quadro.
        const img = await loadImage(src);
        return {
            width: img.naturalWidth,
            height: img.naturalHeight,
            frameAt: function () { return img; }
        };
    }

    /* ----------------------------------------------------------------------
       Banner: a imagem amostrada numa grade de caracteres
       ---------------------------------------------------------------------- */
    function createBanner(container, source) {
        const canvas = document.createElement('canvas');
        canvas.className = 'ascii-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        container.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const sample = document.createElement('canvas');
        const sampleCtx = sample.getContext('2d', { willReadFrequently: true });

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
            dirty = true;
        }

        function render(time) {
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
            const animate = !reduceMotion.matches;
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
                            const push = glow * 8 / (hit.distance || 1);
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
        }

        function destroy() {
            canvas.remove();
            container.classList.remove('is-ascii');
        }

        new ResizeObserver(resize).observe(container);
        resize();

        return { render: render, destroy: destroy };
    }

    /* ----------------------------------------------------------------------
       Campo de fundo: onda de caracteres com ondulação em volta do cursor
       ---------------------------------------------------------------------- */
    function createField() {
        const canvas = document.createElement('canvas');
        canvas.className = 'ascii-field';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.prepend(canvas);

        const ctx = canvas.getContext('2d');
        const cell = 16;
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
            cols = Math.ceil(width / cell);
            rows = Math.ceil(height / cell);
            dirty = true;
        }

        function render(time) {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgb(' + accent.r + ',' + accent.g + ',' + accent.b + ')';

            const t = time / 1000;
            const strength = pointer.strength;
            const radius = 170;
            const top = RAMP.length - 2;

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const cx = x * cell + cell / 2;
                    const cy = y * cell + cell / 2;

                    const wave = Math.sin(x * 0.16 + t * 0.7) * Math.cos(y * 0.21 - t * 0.5) +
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
        }

        window.addEventListener('resize', resize);
        resize();

        return { render: render };
    }

    /* ----------------------------------------------------------------------
       Loop
       ---------------------------------------------------------------------- */
    const layers = [createField()];
    let last = 0;

    function renderAll(time) {
        for (let i = layers.length - 1; i >= 0; i--) {
            try {
                layers[i].render(time);
            } catch (e) {
                // Ex.: imagem de outra origem ou site aberto via file:// (canvas "tainted").
                if (layers[i].destroy) layers[i].destroy();
                layers.splice(i, 1);
            }
        }
    }

    function frame(time) {
        requestAnimationFrame(frame);

        // Com movimento reduzido, desenha um quadro estático só quando algo muda.
        if (reduceMotion.matches) {
            if (!dirty) return;
            pointer.strength = 0;
            renderAll(0);
            dirty = false;
            return;
        }

        if (time - last < FRAME_MS) return;
        last = time;

        pointer.strength += ((pointer.inside ? 1 : 0) - pointer.strength) * 0.12;
        while (ripples.length && time - ripples[0].start > RIPPLE_MS) ripples.shift();
        renderAll(time);
    }

    reduceMotion.addEventListener('change', function () { dirty = true; });

    document.querySelectorAll('[data-ascii-src]').forEach(function (container) {
        createSource(container.dataset.asciiSrc)
            .then(function (source) {
                container.classList.add('is-ascii');
                layers.push(createBanner(container, source));
                dirty = true;
            })
            .catch(function () {
                /* Mantém a imagem de fundo definida no CSS. */
            });
    });

    requestAnimationFrame(frame);
})();
