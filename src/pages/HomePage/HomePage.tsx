import { Banner, Card } from '../../components';
import { emailContact, heroSocialLinks, homeCta, profile, skills } from '../../data';
import './HomePage.css';

const HomePage = () => (
    <main>
        {/* Presentación principal */}
        <Banner profile={profile} links={heroSocialLinks} />

        {/* Conocimientos y servicios */}
        <section className='home-page__services content-section'>
            <div className='container'>
                <div className='home-page__services-header section-heading'>
                    <div>
                        <span className='home-page__kicker'>Cómo puedo ayudarte</span>
                        <h2 className='section-heading__title'>Conocimiento técnico con enfoque práctico.</h2>
                    </div>
                    <p className='section-heading__description'>
                        Cuento con conocimientos en desarrollo web, soporte técnico y administración de sistemas, que aplico según las necesidades de cada proyecto para ofrecer soluciones prácticas y confiables.
                    </p>
                </div>

                {skills.length > 0 ? (
                    <div className='home-page__skills-grid masonry-grid'>
                        {skills.map((skill, index) => (
                            <Card className='skill-card lift-card masonry-grid__item' key={skill.id}>
                                <div className='skill-card__top'>
                                    <span className='skill-card__icon'><i className={skill.icon} aria-hidden='true' /></span>
                                    <span className='skill-card__number'>{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <h3>{skill.title}</h3>
                                {skill.kind === 'text' ? (
                                    <p>{skill.text}</p>
                                ) : (
                                    <ul>
                                        {skill.items.map(({ id, text }) => <li key={id}>{text}</li>)}
                                    </ul>
                                )}
                            </Card>
                        ))}
                    </div>
                ) : (
                    <p className='text-center'>No hay conocimientos registrados.</p>
                )}
            </div>
        </section>

        {/* Llamado a la acción y contacto */}
        <section className='home-page__cta'>
            <div className='container'>
                <div className='home-page__cta-box'>
                    <div>
                        <span className='home-page__kicker'>{homeCta.kicker}</span>
                        <h2>{homeCta.title}</h2>
                    </div>
                    <a href={emailContact.url}>
                        {homeCta.linkLabel} <i className='bi bi-arrow-up-right' aria-hidden='true' />
                    </a>
                </div>
            </div>
        </section>
    </main>
);

export default HomePage;
