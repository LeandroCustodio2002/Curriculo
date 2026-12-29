import { contacts } from '../data/contacts';
import { InfoCard } from './InfoCard';
import { Section } from './Section';

export function ContactSection() {
    return (
        <Section id="contact" title="Con" highlight="tato" emoji="📱">
            <div className="grid grid--cards">
                {contacts.map((contact) => (
                    <InfoCard
                        key={contact.href}
                        href={contact.href}
                        icon={contact.icon}
                        title={contact.title}
                        text={contact.value}
                    />
                ))}
            </div>
        </Section>
    );
}
