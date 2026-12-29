import { aboutLinks, profile } from '../data/profile';
import { asset } from '../lib/asset';

export function About() {
    const [lead, ...bio] = profile.bio;

    return (
        <article className="card about glass" id="about">
            <header className="about__header">
                <div className="about__photo">
                    <img src={asset(profile.photo)} alt={`Foto de ${profile.name}`} width={260} height={260} />
                </div>

                <div className="about__identity">
                    <h1>{profile.name}</h1>
                    <p className="about__role">{profile.role}</p>
                </div>

                <div className="about__actions">
                    {aboutLinks.map((link, index) => (
                        <a
                            key={link.href}
                            className={index === 0 ? 'btn' : 'btn btn--ghost'}
                            href={link.href}
                            target="_blank"
                            rel="noopener"
                        >
                            <i className={link.icon} aria-hidden="true" /> {link.label}
                        </a>
                    ))}
                </div>
            </header>

            <p className="about__lead">{lead}</p>

            <div className="about__bio">
                {bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
        </article>
    );
}
