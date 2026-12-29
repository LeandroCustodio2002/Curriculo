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
    image: string;
    /** Ícone monocromático que precisa inverter de cor no tema escuro. */
    mono?: boolean;
}

export interface Project {
    name: string;
    description: string;
    image: string;
    link: string;
}
