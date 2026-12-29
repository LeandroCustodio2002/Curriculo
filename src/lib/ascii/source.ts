import { GIF_MAX_WIDTH } from './constants';

/** Imagem estática ou GIF que o banner amostra a cada quadro. */
export interface ImageSource {
    width: number;
    height: number;
    frameAt(time: number): CanvasImageSource;
}

interface GifFrame {
    bitmap: ImageBitmap;
    duration: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// Com ImageDecoder (Chrome, Edge, Firefox) cada quadro do GIF vira um bitmap reduzido
// com a sua duração, e a animação segue o tempo do próprio GIF.
async function loadGifFrames(src: string): Promise<GifFrame[]> {
    const response = await fetch(src);
    const decoder = new ImageDecoder({ data: await response.arrayBuffer(), type: 'image/gif' });
    await decoder.tracks.ready;
    await decoder.completed;

    const frames: GifFrame[] = [];
    const count = decoder.tracks.selectedTrack?.frameCount ?? 0;

    for (let i = 0; i < count; i++) {
        const frame = (await decoder.decode({ frameIndex: i })).image;
        const scale = Math.min(1, GIF_MAX_WIDTH / frame.displayWidth);
        const bitmap = await createImageBitmap(frame, {
            resizeWidth: Math.max(1, Math.round(frame.displayWidth * scale)),
            resizeHeight: Math.max(1, Math.round(frame.displayHeight * scale)),
            resizeQuality: 'medium',
        });
        // `duration` vem em microssegundos.
        frames.push({ bitmap, duration: Math.max(20, (frame.duration ?? 100000) / 1000) });
        frame.close();
    }

    decoder.close();
    return frames;
}

function framesSource(frames: GifFrame[]): ImageSource {
    const total = frames.reduce((sum, frame) => sum + frame.duration, 0);

    return {
        width: frames[0].bitmap.width,
        height: frames[0].bitmap.height,
        frameAt(time) {
            let t = time % total;
            for (const frame of frames) {
                if (t < frame.duration) return frame.bitmap;
                t -= frame.duration;
            }
            return frames[frames.length - 1].bitmap;
        },
    };
}

export async function createSource(src: string): Promise<ImageSource> {
    const isGif = /\.gif($|[?#])/i.test(src);

    if (isGif && 'ImageDecoder' in window) {
        try {
            if (await ImageDecoder.isTypeSupported('image/gif')) {
                const frames = await loadGifFrames(src);
                if (frames.length) return framesSource(frames);
            }
        } catch {
            /* Cai para o <img> abaixo. */
        }
    }

    // Sem ImageDecoder, desenhar o <img> pega o quadro atual do GIF (Chrome e Firefox);
    // no Safari fica só o primeiro quadro.
    const img = await loadImage(src);
    return {
        width: img.naturalWidth,
        height: img.naturalHeight,
        frameAt: () => img,
    };
}
