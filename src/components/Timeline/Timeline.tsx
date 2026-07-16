import type { Study } from '../../interfaces';
import Card from '../Card/Card';
import './Timeline.css';

interface Props {
    data: readonly Study[];
}

const Timeline = ({ data }: Props) => {
    if (data.length === 0) {
        return <p className='text-center mb-0'>No hay estudios registrados.</p>;
    }

    return (
        <div className='p-timeline p-timeline-alternate p-timeline-vertical'>
            {/* Etapas de formación académica */}
            {data.map((item, index) => (
                <div key={item.id} className='p-timeline-event'>
                    <div className='p-timeline-event-opposite' />
                    <div className='p-timeline-event-separator'>
                        <span className='p-timeline-event-marker' style={{ backgroundColor: item.color }}>
                            <i className={item.icon} aria-hidden='true' />
                        </span>
                        {index < data.length - 1 && <div className='p-timeline-event-connector' />}
                    </div>
                    <div className='p-timeline-event-content'>
                        <Card
                            title={item.education}
                            subtitle={item.period}
                            className='timeline-card'
                            bodyClassName='timeline-card__body'
                        >
                            <p className='timeline-card__institution'>{item.institution}</p>
                            {item.degree && (
                                <div className='timeline-card__degree'>
                                    <span>Título obtenido</span>
                                    <strong>{item.degree}</strong>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Timeline;
