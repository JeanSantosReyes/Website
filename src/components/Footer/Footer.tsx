import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { Profile, SocialLink } from '../../interfaces';
import './Footer.css';

interface Props {
    contact: SocialLink;
    links: readonly SocialLink[];
    profile: Profile;
}

const Footer = ({ contact, links, profile }: Props) => {
    const year = new Date().getFullYear();
    const email = contact.url.replace('mailto:', '');

    return (
        <footer className='site-footer'>
            <div className='site-footer__glow' aria-hidden='true' />
            <div className='container site-footer__container'>
                <div className='site-footer__grid'>
                    {/* Identidad y descripción */}
                    <div className='site-footer__identity'>
                        <Link className='site-footer__brand' to='/' aria-label={`${profile.name}, ir al inicio`}>
                            <span><i className='bi bi-fire' aria-hidden='true' /></span>
                            <span>
                                <strong>{profile.name}</strong>
                                <small>{profile.role}</small>
                            </span>
                        </Link>
                        <p>{profile.footerDescription}</p>
                    </div>

                    {/* Correo y redes sociales */}
                    <div className='site-footer__contact'>
                        <h2>Conectemos</h2>
                        <a className='site-footer__email' href={contact.url}>
                            <i className='bi bi-envelope' aria-hidden='true' />
                            <span>{email}</span>
                        </a>
                        {links.length > 0 && (
                            <div className='site-footer__social' aria-label='Redes sociales'>
                                {links.map(({ id, label, url, icon, color }) => (
                                    <a
                                        href={url}
                                        target='_blank'
                                        rel='noreferrer'
                                        aria-label={label}
                                        title={label}
                                        key={id}
                                        style={{ '--social-color': color } as CSSProperties}
                                    >
                                        <i className={icon} aria-hidden='true' />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Derechos de autor */}
                <div className='site-footer__bottom'>
                    <span>© {year} {profile.name}. Todos los derechos reservados.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
