import { useCallback, useEffect, useState } from 'react';

const desktop = window.matchMedia('(min-width: 861px)');

/** Estado do menu lateral do celular: trava a rolagem, fecha com Esc e ao voltar para o desktop. */
export function useMobileMenu() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') setOpen(false);
        }
        function onDesktop(event: MediaQueryListEvent) {
            if (event.matches) setOpen(false);
        }
        document.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onDesktop);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onDesktop);
        };
    }, []);

    const toggle = useCallback(() => setOpen((value) => !value), []);
    const close = useCallback(() => setOpen(false), []);

    return { open, toggle, close };
}
