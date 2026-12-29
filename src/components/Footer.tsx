import { profile, socialLinks } from '../data/profile';

export function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="site-footer__panel glass">
                    <p className="site-footer__title">
                        Redes Sociais <span aria-hidden="true">📨</span>
                    </p>

                    <ul className="social-icons">
                        {socialLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} target="_blank" rel="noopener" aria-label={link.label}>
                                    <i className={link.icon} aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <p className="copyright">{profile.shortName} &copy; Todos os direitos reservados</p>
                </div>
            </div>
        </footer>
    );
}
