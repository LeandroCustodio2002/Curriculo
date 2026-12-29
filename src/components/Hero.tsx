import { asset } from '../lib/asset';
import { currentBanner } from '../lib/banner';
import { About } from './About';
import { AsciiBanner } from './AsciiBanner';

export function Hero() {
    return (
        <section className="hero" id="top">
            <AsciiBanner src={asset(currentBanner.src)} label="Imagem de capa" />

            <div className="container">
                <About />
            </div>
        </section>
    );
}
