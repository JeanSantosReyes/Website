import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import type { AppRoute } from '../../config/routes';
import './Navbar.css';

interface Props {
    routes: readonly AppRoute[];
}

const Navbar = ({ routes }: Props) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const updateNavbar = () => setIsScrolled(window.scrollY > 24);
        updateNavbar();
        window.addEventListener('scroll', updateNavbar, { passive: true });
        return () => window.removeEventListener('scroll', updateNavbar);
    }, []);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav
            className={`site-nav ${isScrolled ? 'site-nav--scrolled' : ''}`}
            aria-label='Navegación principal'
        >
            <div className='container site-nav__inner'>
                {/* Marca y enlace al inicio */}
                <Link className='site-nav__brand' to='/' onClick={closeMenu} aria-label='Ir al inicio'>
                    <i className='bi bi-fire' aria-hidden='true' />
                </Link>

                {/* Control del menú en dispositivos móviles */}
                <button
                    className='site-nav__toggle'
                    type='button'
                    aria-expanded={isOpen}
                    aria-controls='primary-navigation'
                    aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                    onClick={() => setIsOpen((open) => !open)}
                >
                    <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'}`} aria-hidden='true' />
                </button>

                {/* Enlaces de navegación */}
                <div id='primary-navigation' className={`site-nav__links ${isOpen ? 'is-open' : ''}`}>
                    {routes.map(({ id, path, label }) => (
                        <NavLink
                            key={id}
                            className='site-nav__link'
                            to={path}
                            end={path === '/'}
                            onClick={closeMenu}
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
