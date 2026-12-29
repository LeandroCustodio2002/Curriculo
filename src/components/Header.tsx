import { navLinks, profile } from '../data/profile';
import { useMobileMenu } from '../hooks/useMobileMenu';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
    const menu = useMobileMenu();

    return (
        <>
            <header className="site-header">
                <div className="container site-header__inner">
                    <a className="brand" href="#top">
                        <span className="brand__mark">{profile.initials}</span>
                        <span className="brand__name">{profile.shortName}</span>
                    </a>

                    <nav className={menu.open ? 'nav is-open' : 'nav'} id="nav" aria-label="Navegação principal">
                        <ul className="nav__list">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={menu.close}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="site-header__actions">
                        <ThemeToggle />

                        <button
                            type="button"
                            className="icon-btn nav-toggle"
                            onClick={menu.toggle}
                            aria-label={menu.open ? 'Fechar menu' : 'Abrir menu'}
                            aria-expanded={menu.open}
                            aria-controls="nav"
                        >
                            <span className="nav-toggle__bars" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <div className="nav-backdrop" hidden={!menu.open} onClick={menu.close} />
        </>
    );
}
