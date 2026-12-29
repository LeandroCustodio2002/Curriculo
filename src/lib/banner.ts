import { banners } from '../data/profile';
import type { Banner } from '../types';

/** Banner desta visita: sorteado uma vez, quando o módulo carrega. */
export const currentBanner: Banner = banners[Math.floor(Math.random() * banners.length)];

/**
 * Passa a paleta do banner para o CSS (--banner-light-* e --banner-dark-*), que monta
 * o --accent de cada tema. Roda antes do primeiro render, para o site já nascer na cor certa.
 */
export function applyBannerPalette(banner: Banner = currentBanner) {
    const style = document.documentElement.style;
    for (const theme of ['light', 'dark'] as const) {
        const tone = banner[theme];
        style.setProperty(`--banner-${theme}-accent`, tone.accent);
        style.setProperty(`--banner-${theme}-strong`, tone.strong);
        style.setProperty(`--banner-${theme}-contrast`, tone.contrast);
    }
}
