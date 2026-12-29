import { formations } from '../data/formations';
import { InfoCard } from './InfoCard';
import { Section } from './Section';

export function FormationsSection() {
    return (
        <Section id="formations" title="For" highlight="mações" emoji="🎓">
            <div className="grid grid--cards">
                {formations.map((formation) => (
                    <InfoCard
                        key={formation.title}
                        icon="fas fa-graduation-cap"
                        title={formation.title}
                        text={`${formation.period} · ${formation.institution}`}
                    />
                ))}
            </div>
        </Section>
    );
}
