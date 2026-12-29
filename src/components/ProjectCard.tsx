import { asset } from '../lib/asset';
import type { Project, ProjectDemo } from '../types';

const DEMO_ACTION: Record<ProjectDemo['type'], { label: string; icon: string }> = {
    site: { label: 'Ver ao vivo', icon: 'fas fa-external-link-alt' },
    video: { label: 'Assistir demo', icon: 'fas fa-play' },
    game: { label: 'Jogar no itch.io', icon: 'fas fa-gamepad' },
};

export function ProjectCard({ project }: { project: Project }) {
    const demo = project.demo && { ...DEMO_ACTION[project.demo.type], href: project.demo.href };

    return (
        <article className={project.featured ? 'project project--featured glass' : 'project glass'}>
            <div className="project__media">
                <img src={asset(project.image)} alt={`Captura de tela do projeto ${project.name}`} loading="lazy" />
                <span className="project__kind">{project.kind}</span>
            </div>

            <div className="project__body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <ul className="project__stack" aria-label="Tecnologias">
                    {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>

                <div className="project__actions">
                    {demo && (
                        <a className="btn" href={demo.href} target="_blank" rel="noopener">
                            <i className={demo.icon} aria-hidden="true" /> {demo.label}
                        </a>
                    )}
                    {project.code && (
                        <a
                            className={demo ? 'btn btn--ghost' : 'btn'}
                            href={project.code}
                            target="_blank"
                            rel="noopener"
                        >
                            <i className="fab fa-github" aria-hidden="true" /> Código
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
