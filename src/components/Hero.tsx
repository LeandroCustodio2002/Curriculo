import { profile } from '../data/profile';
import { asset } from '../lib/asset';
import { About } from './About';
import { AsciiBanner } from './AsciiBanner';

export function Hero() {
    return (
        <section className="hero" id="top">
            <AsciiBanner src={asset(profile.banner)} label="Imagem de capa" />

            <div className="container">
                <About />
            </div>
        </section>
    );
}
