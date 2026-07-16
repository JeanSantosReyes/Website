import { Card, SmoothImage, Timeline } from '../../components';
import { profilePhotoImage } from '../../assets/images';
import { experience, experienceSection, profile, studies, studiesSection } from '../../data';
import './AboutPage.css';

const AboutPage = () => (
    <>
        {/* Presentación personal */}
        <header className='about-page__header page-header'>
            <div className='about-page__header-glow page-header__glow' aria-hidden='true' />
            <div className='container about-page__header-content page-header__content'>
                <div className='about-page__portrait-frame'>
                    <div className='about-page__portrait'>
                        <SmoothImage
                            src={profilePhotoImage}
                            alt={`Retrato de ${profile.name}`}
                            wrapperClassName='about-page__portrait-image'
                            aspectRatio='1 / 1'
                            loading='eager'
                            fetchPriority='high'
                            width={1718}
                            height={1992}
                        />
                    </div>
                </div>

                <div className='about-page__intro'>
                    <h1>{profile.name}</h1>
                    <p>{profile.introduction}</p>
                </div>
            </div>
        </header>

        {/* Experiencia profesional */}
        <section className='about-page__experience content-section'>
            <div className='container'>
                <div className='section-heading'>
                    <div>
                        <h2 className='section-heading__title'>{experienceSection.title}</h2>
                    </div>
                    <p className='section-heading__description'>{experienceSection.description}</p>
                </div>

                {experience.length > 0 ? (
                    <div className='about-page__experience-grid'>
                        {experience.map(({ id, place, description, color, icon }) => (
                            <Card className='experience-card lift-card' bodyClassName='experience-card__body' key={id}>
                                <span className='experience-card__icon' style={{ color }}>
                                    <i className={icon} aria-hidden='true' />
                                </span>
                                <h3>{place}</h3>
                                <p>{description}</p>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <p className='text-center'>No hay experiencia registrada.</p>
                )}
            </div>
        </section>

        {/* Formación académica */}
        <section className='about-page__studies content-section'>
            <div className='container'>
                <div className='section-heading'>
                    <h2 className='section-heading__title'>{studiesSection.title}</h2>
                    <p className='section-heading__description'>{studiesSection.description}</p>
                </div>
                <Timeline data={studies} />
            </div>
        </section>
    </>
);

export default AboutPage;
