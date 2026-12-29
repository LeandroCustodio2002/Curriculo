import type { Banner, NavLink, SocialLink } from '../types';

export const profile = {
    name: 'Leandro de Oliveira Custódio',
    shortName: 'Leandro Custódio',
    initials: 'LC',
    role: 'Software engineer em IA, back-end e games',
    photo: 'images/foto2.jpg',
    bio: [
        'Olá! Sou Leandro Custódio, Software Engineer com experiência no desenvolvimento de soluções de software e inteligência artificial.',
        'Atualmente, trabalho no Klubi, onde desenvolvo aplicações e soluções envolvendo agentes de IA, LLMs, integrações e sistemas conversacionais. Minha experiência inclui o desenvolvimento de APIs, automações, ferramentas internas e aplicações utilizando tecnologias como TypeScript e Python.',
        'Sou formado em Ciência da Computação pelo Inteli e também tenho experiência anterior no BTG Pactual, onde trabalhei com desenvolvimento back-end, APIs e manutenção de sistemas utilizando Java, Spring Boot e Node.js.',
        'Além da engenharia de software, tenho uma forte conexão com o universo criativo. Sou apaixonado por desenvolvimento de jogos, game design e arte digital, e dedico parte do meu tempo a projetos independentes utilizando Godot e C#.',
        'Gosto de explorar a interseção entre tecnologia e criatividade, transformando ideias em experiências e produtos funcionais. Estou sempre buscando aprender, experimentar e construir coisas novas.',
    ],
};

/**
 * Imagens ou .gifs desenhados em ASCII no banner; um é sorteado a cada carregamento e
 * o site inteiro assume a cor de destaque dele. As cores foram escolhidas à mão, pelo
 * detalhe que mais chama atenção (em geral os olhos), e passam no contraste WCAG AA.
 */
export const banners: Banner[] = [
    {
        // Sharingan.
        src: 'images/itachi.gif',
        dark: { accent: '#ff4545', strong: '#ff7070', contrast: '#1a0000' },
        light: { accent: '#c01c1c', strong: '#9c1414', contrast: '#ffffff' },
    },
    {
        // Olhos âmbar.
        src: 'images/gon.gif',
        dark: { accent: '#ffc21a', strong: '#ffd255', contrast: '#1a1100' },
        light: { accent: '#946000', strong: '#784e00', contrast: '#ffffff' },
    },
    {
        // Os olhos ficam atrás dos óculos; vale o lilás do cabelo e das lentes.
        src: 'images/gojo.gif',
        dark: { accent: '#b9a3ff', strong: '#cfc0ff', contrast: '#120a2a' },
        light: { accent: '#6a4ad6', strong: '#553ab4', contrast: '#ffffff' },
    },
    {
        // A água escorrendo no rosto.
        src: 'images/luffy.gif',
        dark: { accent: '#4fe0d3', strong: '#7ae9df', contrast: '#00201d' },
        light: { accent: '#0b766e', strong: '#085e58', contrast: '#ffffff' },
    },
    {
        // O azul da abertura de Cowboy Bebop.
        src: 'images/cowb.gif',
        dark: { accent: '#3fa9ff', strong: '#70bfff', contrast: '#00142a' },
        light: { accent: '#0a63b8', strong: '#084f94', contrast: '#ffffff' },
    },
];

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
