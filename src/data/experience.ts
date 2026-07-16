import type { Experience } from '../interfaces';

export const experienceSection = {
    title: 'Experiencia aplicada en distintos entornos.',
    description: 'Participación en desarrollo web, soporte informático y capacitación a usuarios, atendiendo diferentes necesidades técnicas y digitales.'
} as const;

export const experience = [
    {
        id: 'biodel-laboratorios',
        place: 'Biodel Laboratorios',
        description: 'Desarrollo e implementación de sitios web corporativos y de comercio electrónico (tiendas virtuales) en el CMS de WordPress; Asistente de TIC’s y encargado de atención al cliente en línea a través de bots.',
        color: '#EB2F06',
        icon: 'bi bi-rocket-takeoff-fill',
    },
    {
        id: 'ucci-uleam',
        place: 'Unidad Central de Coordinación Informática',
        description: 'Mantenimiento preventivo y correctivo a los equipos informáticos de la ULEAM.',
        color: '#265BD6',
        icon: 'bi bi-wrench-adjustable-circle-fill',
    },
    {
        id: 'fundacion-rostro-de-jesus',
        place: 'Fundación Rostro de Jesús',
        description: 'Capacitación sobre planillas de consumo de energía eléctrica, de agua y uso del sistema de citas médicas en subcentros de la localidad, entre otros temas, dirigido al público.',
        color: '#18BF8F',
        icon: 'bi bi-display-fill',
    },
] satisfies readonly Experience[];
