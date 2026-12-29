import { technologies } from '../data/technologies';
import { asset } from '../lib/asset';
import { Section } from './Section';

export function TechnologiesSection() {
    return (
        <Section id="tecnology" title="Tec" highlight="nologias" emoji="💻" alt>
            <ul className="grid grid--tech">
                {technologies.map((tech) => (
                    <li key={tech.name} className="tech glass">
                        <img
                            className={tech.mono ? 'is-mono' : undefined}
                            src={asset(tech.image)}
                            alt=""
                            loading="lazy"
                            width={48}
                            height={48}
                        />
                        <span>{tech.name}</span>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
