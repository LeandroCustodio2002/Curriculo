/** Caminho de um arquivo de `public/` respeitando o `base` do Vite (/Curriculo/ no GitHub Pages). */
export function asset(path: string): string {
    return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
