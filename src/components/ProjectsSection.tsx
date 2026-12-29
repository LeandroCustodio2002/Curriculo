import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

// O projeto em destaque vem primeiro, num card largo.
const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

export function ProjectsSection() {
    return (
        <Section id="projects" title="Pro" highlight="jetos" emoji="👨‍💻">
            <div className="grid grid--projects projects_section">
                {ordered.map((project) => (
                    <ProjectCard key={project.name} project={project} />
                ))}
            </div>
        </Section>
    );
}
