import type { ReactNode } from 'react';
import './Card.css';

interface Props {
    title?: string;
    subtitle?: string;
    children: ReactNode;
    className?: string;
    bodyClassName?: string;
}

const Card = ({ title, subtitle, children, className = '', bodyClassName = '' }: Props) => (
    <article className={`content-card border-style ${className}`.trim()}>
        <div className={`content-card__body ${bodyClassName}`.trim()}>
            {title && <h3 className='content-card__title'>{title}</h3>}
            {subtitle && <p className='content-card__subtitle'>{subtitle}</p>}
            <div className='content-card__content'>{children}</div>
        </div>
    </article>
);

export default Card;
