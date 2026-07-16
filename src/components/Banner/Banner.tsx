import type { Profile, SocialLink } from '../../interfaces';
import { bannerBackgroundImage, developerImage } from '../../assets/images';
import SmoothImage from '../SmoothImage/SmoothImage';
import './Banner.css';

interface Props {
    profile: Profile;
    links: readonly SocialLink[];
}

const Banner = ({ profile, links }: Props) => (
    <section className='banner' style={{ backgroundImage: `url(${bannerBackgroundImage})` }}>
        <div className='container'>
            <div className='row align-items-center text-white'>
                {/* Información principal y enlaces de contacto */}
                <div className='col-lg-6 text-center text-lg-start animate__zoomIn'>
                    <h1 className='display-2'>
                        <span className='title'>{profile.role}</span>
                        <span className='description lh-base'>{profile.name}</span>
                    </h1>
                    {links.length > 0 && (
                        <div className='banner__links d-flex mt-3 gap-3 justify-content-center justify-content-lg-start align-items-center'>
                            {links.map(({ id, label, url, icon, color, heroColor, heroImageUrl }) => (
                                <a
                                    href={url}
                                    key={id}
                                    target={url.startsWith('http') ? '_blank' : undefined}
                                    rel={url.startsWith('http') ? 'noreferrer' : undefined}
                                    aria-label={label}
                                    title={label}
                                    style={{ color: heroColor ?? color }}
                                >
                                    {heroImageUrl ? (
                                        <SmoothImage
                                            src={heroImageUrl}
                                            alt=''
                                            wrapperClassName='banner__link-image'
                                            aspectRatio='1 / 1'
                                            loading='eager'
                                            width={40}
                                            height={40}
                                        />
                                    ) : (
                                        <i className={icon} aria-hidden='true' />
                                    )}
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Ilustración, órbitas y tarjetas flotantes */}
                <div className='col-lg-6 mt-4 mt-lg-0 banner__visual animate__zoomIn' aria-hidden='true'>
                    <div className='banner__orbit banner__orbit--one' />
                    <div className='banner__orbit banner__orbit--two' />
                    <div className='banner__image-wrap'>
                        <SmoothImage
                            src={developerImage}
                            alt=''
                            wrapperClassName='banner__illustration'
                            aspectRatio='1 / 1'
                            loading='eager'
                            fetchPriority='high'
                            width={500}
                            height={500}
                        />
                    </div>
                    {profile.heroBadges.map(({ id, title, subtitle, icon, position }) => (
                        <div className={`banner__floating-card banner__floating-card--${position}`} key={id}>
                            <i className={icon} />
                            <span><strong>{title}</strong>{subtitle}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Transición visual hacia la sección de conocimientos */}
        <svg className='hero-waves' xmlns='http://www.w3.org/2000/svg' viewBox='0 24 150 30' preserveAspectRatio='none' aria-hidden='true'>
            <defs>
                <path id='wave-path' d='M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z' />
            </defs>
            <g className='wave1'><use href='#wave-path' x='50' y='3' fill='rgba(255,255,255, .1)' /></g>
            <g className='wave2'><use href='#wave-path' x='50' y='0' fill='rgba(255,255,255, .2)' /></g>
            <g className='wave3'><use href='#wave-path' x='50' y='9' /></g>
        </svg>
    </section>
);

export default Banner;
