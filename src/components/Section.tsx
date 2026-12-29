import type { ReactNode } from 'react';

interface SectionProps {
    id: string;
    /** Início do título, sem destaque. */
    title: string;
    /** Parte do título na cor de destaque. */
    highlight: string;
    emoji: string;
    /** Fundo alternado. */
    alt?: boolean;
    children: ReactNode;
}

export function Section({ id, title, highlight, emoji, alt = false, children }: SectionProps) {
    return (
        <section className={alt ? 'section section--alt' : 'section'} id={id}>
            <div className="container">
                <h2 className="heading">
                    {title}
                    <span>{highlight}</span> <span aria-hidden="true">{emoji}</span>
                </h2>
                {children}
            </div>
        </section>
    );
}
