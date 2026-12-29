import { aboutLinks, profile } from '../data/profile';
import { asset } from '../lib/asset';

export function About() {
    return (
        <article className="card about glass" id="about">
            <div className="about__photo">
                <img src={asset(profile.photo)} alt={`Foto de ${profile.name}`} width={260} height={260} />
            </div>

            <div className="about__text">
                <p className="eyebrow">{profile.role}</p>
                <h1>
                    {profile.name} <span aria-hidden="true">📌</span>
                </h1>

                {profile.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}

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
            </div>
        </article>
    );
}
