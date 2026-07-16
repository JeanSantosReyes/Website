import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './ScrollTop.css';

const ScrollTop = () => {
    const [visible, setVisible] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY >= 300);
        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });
        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <button
            type='button'
            className={visible ? 'p-scrolltop' : 'hide'}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label='Volver arriba'
        >
            <i className='bi bi-chevron-up' aria-hidden='true' />
        </button>
    );
};

export default ScrollTop;
