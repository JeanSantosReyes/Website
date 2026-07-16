import { Card, SmoothImage } from '../../components';
import { projects, projectsPage } from '../../data';
import './PortfolioPage.css';

const PortfolioPage = () => (
    <main className='portfolio-page'>
        {/* Presentación y resumen de proyectos */}
        <header className='portfolio-page__header page-header'>
            <div className='portfolio-page__glow portfolio-page__glow--left page-header__glow' aria-hidden='true' />
            <div className='portfolio-page__glow portfolio-page__glow--right page-header__glow' aria-hidden='true' />
            <div className='container portfolio-page__header-content page-header__content'>
                <div>
                    <h1>{projectsPage.title}</h1>
                    <p>{projectsPage.description}</p>
                </div>
                <div className='portfolio-page__counter' aria-label={`${projects.length} ${projectsPage.counterLabel}`}>
                    <strong>{projects.length.toString().padStart(2, '0')}</strong>
                    <span>{projectsPage.counterLabel}</span>
                </div>
            </div>
        </header>

        {/* Galería de proyectos */}
        <section className='portfolio-page__projects content-section' aria-label='Listado de proyectos'>
            <div className='container'>
                {projects.length > 0 ? (
                    <div className='portfolio-page__grid masonry-grid'>
                        {projects.map(({ id, title, imageUrl, imageWidth, imageHeight, url }) => (
                            <a
                                className='project-card-link masonry-grid__item'
                                href={url}
                                target='_blank'
                                rel='noreferrer'
                                aria-label={`Abrir proyecto ${title}`}
                                key={id}
                            >
                                <Card className='project-card' bodyClassName='project-card__body'>
                                    <SmoothImage
                                        src={imageUrl}
                                        alt={`Vista previa de ${title}`}
                                        wrapperClassName='project-card__image'
                                        aspectRatio={`${imageWidth} / ${imageHeight}`}
                                        loading='lazy'
                                        decoding='async'
                                        width={imageWidth}
                                        height={imageHeight}
                                    />
                                    <span className='project-card__overlay'>
                                        <span className='project-card__title'>{title}</span>
                                        <span className='project-card__action' aria-hidden='true'>
                                            <i className='bi bi-arrow-up-right' />
                                        </span>
                                    </span>
                                </Card>
                            </a>
                        ))}
                    </div>
                ) : (
                    <p className='text-center'>No hay proyectos registrados.</p>
                )}
            </div>
        </section>
    </main>
);

export default PortfolioPage;
