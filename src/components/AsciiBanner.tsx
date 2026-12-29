import { useEffect, useRef, useState } from 'react';
import { createBannerLayer } from '../lib/ascii/banner';
import { addLayer } from '../lib/ascii/loop';
import { createSource } from '../lib/ascii/source';

interface AsciiBannerProps {
    /** Imagem ou .gif desenhado em ASCII. */
    src: string;
    label: string;
}

/**
 * Banner que desenha `src` em ASCII. Enquanto a imagem carrega, ou se o canvas falhar
 * (ex.: site aberto via file://), fica a imagem de fundo definida no CSS.
 */
export function AsciiBanner({ src, label }: AsciiBannerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;

        let cleanup: (() => void) | undefined;
        let cancelled = false;

        createSource(src)
            .then((source) => {
                if (cancelled) return;

                const layer = createBannerLayer(container, canvas, source);
                layer.onError = () => {
                    layer.destroy();
                    setReady(false);
                };
                const remove = addLayer(layer);
                cleanup = () => {
                    remove();
                    layer.destroy();
                };
                setReady(true);
            })
            .catch(() => {
                /* Mantém a imagem de fundo do CSS. */
            });

        return () => {
            cancelled = true;
            cleanup?.();
            setReady(false);
        };
    }, [src]);

    return (
        <div
            ref={containerRef}
            className={ready ? 'hero__media is-ascii' : 'hero__media'}
            role="img"
            aria-label={label}
        >
            <canvas ref={canvasRef} className="ascii-canvas" aria-hidden="true" hidden={!ready} />
        </div>
    );
}
