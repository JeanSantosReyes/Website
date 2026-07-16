import { Link } from 'react-router-dom';
import './PageNotFound.css';

const PageNotFound = () => (
    <main className='not-found'>
        {/* Mensaje de ruta no encontrada */}
        <div className='not-found__orb' aria-hidden='true' />
        <div className='container not-found__content'>
            <span>404</span>
            <h1>Esta página se salió del mapa.</h1>
            <p>No encontramos la ruta que buscas, pero puedes volver al inicio y continuar explorando.</p>
            <Link to='/'>
                <i className='bi bi-arrow-left' aria-hidden='true' /> Volver al inicio
            </Link>
        </div>
    </main>
);

export default PageNotFound;
