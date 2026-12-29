import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function ProjectsSection() {
    return (
        <Section id="projects" title="Pro" highlight="jetos" emoji="👨‍💻">
            <div className="grid grid--projects projects_section">
                {projects.map((project) => (
                    <ProjectCard key={project.link} project={project} />
                ))}
            </div>
        </Section>
    );
}
