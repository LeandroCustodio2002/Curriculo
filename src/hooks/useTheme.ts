import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');

function readStored(): Theme | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === 'light' || value === 'dark' ? value : null;
    } catch {
        return null;
    }
}

// O script inline do index.html já aplicou o tema antes do React montar.
function initialTheme(): Theme {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

/** Tema claro/escuro: segue o sistema até o usuário escolher, e guarda a escolha no navegador. */
export function useTheme() {
    const [theme, setTheme] = useState<Theme>(initialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', theme === 'dark' ? '#121519' : '#1a1d23');
    }, [theme]);

    // Acompanha o sistema enquanto o usuário não escolher um tema manualmente.
    useEffect(() => {
        function onChange(event: MediaQueryListEvent) {
            if (!readStored()) setTheme(event.matches ? 'dark' : 'light');
        }
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    const toggle = useCallback(() => {
        setTheme((current) => {
            const next = current === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch {
                /* localStorage indisponível (modo privado): tema vale só nesta sessão. */
            }
            return next;
        });
    }, []);

    return { theme, toggle };
}
