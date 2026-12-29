import type { NavLink, SocialLink } from '../types';

export const profile = {
    name: 'Leandro de Oliveira Custódio',
    shortName: 'Leandro Custódio',
    initials: 'LC',
    role: 'Software engineer em IA, back-end e games',
    photo: 'images/foto2.jpg',
    /** Imagens ou .gifs desenhados em ASCII no banner; um é sorteado a cada carregamento. */
    banners: ['images/cowb.gif', 'images/luffy.gif', 'images/gojo.gif', 'images/gon.gif', 'images/itachi.gif'],
    bio: [
        'Olá! Sou Leandro Custódio, Software Engineer com experiência no desenvolvimento de soluções de software e inteligência artificial.',
        'Atualmente, trabalho no Klubi, onde desenvolvo aplicações e soluções envolvendo agentes de IA, LLMs, integrações e sistemas conversacionais. Minha experiência inclui o desenvolvimento de APIs, automações, ferramentas internas e aplicações utilizando tecnologias como TypeScript e Python.',
        'Sou formado em Ciência da Computação pelo Inteli e também tenho experiência anterior no BTG Pactual, onde trabalhei com desenvolvimento back-end, APIs e manutenção de sistemas utilizando Java, Spring Boot e Node.js.',
        'Além da engenharia de software, tenho uma forte conexão com o universo criativo. Sou apaixonado por desenvolvimento de jogos, game design e arte digital, e dedico parte do meu tempo a projetos independentes utilizando Godot e C#.',
        'Gosto de explorar a interseção entre tecnologia e criatividade, transformando ideias em experiências e produtos funcionais. Estou sempre buscando aprender, experimentar e construir coisas novas.',
    ],
};

export const navLinks: NavLink[] = [
    { href: '#about', label: 'Home' },
    { href: '#contact', label: 'Contato' },
    { href: '#formations', label: 'Formações' },
    { href: '#tecnology', label: 'Tecnologias' },
    { href: '#projects', label: 'Projetos' },
];

const github: SocialLink = { href: 'https://github.com/ImOutOfBounds', label: 'GitHub', icon: 'fab fa-github' };
const linkedin: SocialLink = {
    href: 'https://www.linkedin.com/in/leandro-custodio/',
    label: 'LinkedIn',
    icon: 'fab fa-linkedin',
};

/** Ícones do rodapé. */
export const socialLinks: SocialLink[] = [github, linkedin];

/** Botões do "sobre mim"; o primeiro é o destacado. */
export const aboutLinks: SocialLink[] = [linkedin, github];
