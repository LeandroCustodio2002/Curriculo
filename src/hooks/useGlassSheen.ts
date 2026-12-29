import { useEffect } from 'react';

/** Move o reflexo de qualquer card `.glass` para onde está o cursor, sem re-renderizar. */
export function useGlassSheen() {
    useEffect(() => {
        function onPointerMove(event: PointerEvent) {
            const card = (event.target as Element | null)?.closest?.<HTMLElement>('.glass');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--glass-x', `${event.clientX - rect.left}px`);
            card.style.setProperty('--glass-y', `${event.clientY - rect.top}px`);
        }

        document.addEventListener('pointermove', onPointerMove, { passive: true });
        return () => document.removeEventListener('pointermove', onPointerMove);
    }, []);
}
