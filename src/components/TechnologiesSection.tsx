import { techGroups } from '../data/technologies';
import { asset } from '../lib/asset';
import type { Technology } from '../types';
import { Section } from './Section';

function TechIcon({ tech }: { tech: Technology }) {
    if (tech.image) {
        return (
            <img
                className={tech.mono ? 'is-mono' : tech.dim ? 'is-dim' : undefined}
                src={asset(tech.image)}
                alt=""
                loading="lazy"
                width={28}
                height={28}
            />
        );
    }
    return <i className={`tech__fa ${tech.faIcon ?? 'fas fa-code'}`} aria-hidden="true" />;
}

export function TechnologiesSection() {
    return (
        <Section id="tecnology" title="Tec" highlight="nologias" emoji="💻" alt>
            <div className="tech-groups">
                {techGroups.map((group) => (
                    <section key={group.name} className="tech-group" aria-labelledby={`tech-${group.name}`}>
                        <h3 className="tech-group__name" id={`tech-${group.name}`}>
                            {group.name}
                        </h3>
                        <ul className="tech-group__items">
                            {group.items.map((tech) => (
                                <li key={tech.name} className="tech glass">
                                    <TechIcon tech={tech} />
                                    <span>{tech.name}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </Section>
    );
}
