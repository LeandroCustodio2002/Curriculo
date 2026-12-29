interface InfoCardProps {
    icon: string;
    title: string;
    text: string;
    /** Com link, o card inteiro vira um <a>. */
    href?: string;
}

export function InfoCard({ icon, title, text, href }: InfoCardProps) {
    const content = (
        <>
            <span className="card__icon">
                <i className={icon} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
        </>
    );

    if (href) {
        return (
            <a className="card card--hover contact-card glass" href={href}>
                {content}
            </a>
        );
    }

    return <div className="card card--hover glass">{content}</div>;
}
