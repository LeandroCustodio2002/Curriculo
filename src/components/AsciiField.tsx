import { useEffect, useRef } from 'react';
import { createFieldLayer } from '../lib/ascii/field';
import { addLayer } from '../lib/ascii/loop';

/** Campo de caracteres fixo no fundo do site, que reage ao mouse e aos cliques. */
export function AsciiField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const layer = createFieldLayer(canvas);
        const remove = addLayer(layer);
        return () => {
            remove();
            layer.destroy();
        };
    }, []);

    return <canvas ref={canvasRef} className="ascii-field" aria-hidden="true" />;
}
