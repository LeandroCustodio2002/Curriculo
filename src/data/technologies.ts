import type { TechGroup } from '../types';

const logo = (name: string) => `images/tech/${name}.svg`;

export const techGroups: TechGroup[] = [
    {
        name: 'IA',
        items: [
            { name: 'LLMs', faIcon: 'fas fa-brain' },
            { name: 'Agentes de IA', faIcon: 'fas fa-robot' },
        ],
    },
    {
        name: 'Linguagens',
        items: [
            { name: 'TypeScript', image: logo('typescript') },
            { name: 'Python', image: logo('python') },
            { name: 'Java', image: logo('java') },
            { name: 'JavaScript', image: logo('javascript') },
            { name: 'C#', image: logo('csharp') },
            { name: 'C++', image: logo('cplusplus') },
            { name: 'PHP', image: logo('php') },
        ],
    },
    {
        name: 'Back-end',
        items: [
            { name: 'Node.js', image: logo('nodejs') },
            { name: 'Spring Boot', image: logo('spring') },
            { name: 'FastAPI', image: logo('fastapi') },
            { name: 'MySQL', image: logo('mysql'), dim: true },
        ],
    },
    {
        name: 'Front-end',
        items: [
            { name: 'React', image: logo('react') },
            { name: 'Three.js', image: logo('threejs'), mono: true },
            { name: 'HTML', image: logo('html5') },
            { name: 'CSS', image: logo('css3') },
            { name: 'Sass', image: logo('sass') },
            { name: 'Bootstrap', image: logo('bootstrap') },
        ],
    },
    {
        name: 'Games',
        items: [
            { name: 'Godot', image: logo('godot') },
            { name: 'Unity', image: logo('unity'), mono: true },
        ],
    },
    {
        name: 'Ferramentas',
        items: [
            { name: 'Docker', image: logo('docker') },
            { name: 'Git', image: logo('git') },
            { name: 'GitHub', image: logo('github'), mono: true },
        ],
    },
];
