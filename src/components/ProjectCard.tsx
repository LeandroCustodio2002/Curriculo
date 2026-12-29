import { asset } from '../lib/asset';
import type { Project } from '../types';

export function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="project glass">
            <div className="project__media">
                <img src={asset(project.image)} alt={`Captura de tela do projeto ${project.name}`} loading="lazy" />
            </div>
            <div className="project__body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a className="btn btn--block" href={project.link} target="_blank" rel="noopener">
                    Acessar projeto
                </a>
            </div>
        </article>
    );
}
