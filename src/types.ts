/** Cor de destaque num tema: a cor, a variação do hover e a cor do texto sobre ela. */
export interface AccentTone {
    accent: string;
    strong: string;
    contrast: string;
}

/** Banner em ASCII com a paleta tirada da cor que mais chama atenção nele. */
export interface Banner {
    src: string;
    light: AccentTone;
    dark: AccentTone;
}

export interface NavLink {
    href: string;
    label: string;
}

export interface SocialLink {
    href: string;
    label: string;
    icon: string;
}

export interface Contact {
    href: string;
    icon: string;
    title: string;
    value: string;
}

export interface Formation {
    title: string;
    period: string;
    institution: string;
}

export interface Technology {
    name: string;
    /** Logo em public/images/tech; sem ele, usa `faIcon`. */
    image?: string;
    /** Classe do FontAwesome, para o que não tem logo (ex.: LLMs). */
    faIcon?: string;
    /** Logo preto que precisa inverter de cor no tema escuro. */
    mono?: boolean;
    /** Logo escuro que precisa clarear no tema escuro. */
    dim?: boolean;
}

export interface TechGroup {
    name: string;
    items: Technology[];
}

export type ProjectKind = 'Web' | 'IA' | 'Jogo' | 'IoT' | 'Arte ASCII';

/** Como abrir o projeto funcionando: site no ar, vídeo de demonstração ou página do jogo. */
export interface ProjectDemo {
    type: 'site' | 'video' | 'game';
    href: string;
}

export interface Project {
    name: string;
    description: string;
    image: string;
    kind: ProjectKind;
    stack: string[];
    /** Repositório no GitHub. */
    code?: string;
    demo?: ProjectDemo;
    /** Aparece primeiro, num card largo. */
    featured?: boolean;
}
