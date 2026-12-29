import { useEffect, useState } from 'react';

/** `true` quando a página já rolou além do banner do topo (.hero__media). */
export function usePastBanner(offset: number) {
    const [past, setPast] = useState(false);

    useEffect(() => {
        function update() {
            const banner = document.querySelector<HTMLElement>('.hero__media');
            const limit = (banner?.offsetHeight ?? 0) - offset;
            setPast(window.scrollY > limit);
        }

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [offset]);

    return past;
}
