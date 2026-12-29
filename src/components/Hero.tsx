import { useState } from 'react';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';
import { About } from './About';
import { AsciiBanner } from './AsciiBanner';

function pickBanner() {
    return profile.banners[Math.floor(Math.random() * profile.banners.length)];
}

export function Hero() {
    // Sorteado uma vez por carregamento da página.
    const [banner] = useState(pickBanner);

    return (
        <section className="hero" id="top">
            <AsciiBanner src={asset(banner)} label="Imagem de capa" />

            <div className="container">
                <About />
            </div>
        </section>
    );
}
