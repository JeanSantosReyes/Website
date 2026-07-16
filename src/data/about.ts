import type { Profile, Study } from '../interfaces';

export const profile = {
    name: 'Jean Santos Reyes',
    role: 'Frontend Developer',
    introduction: 'Soy una persona responsable, respetuosa, honesta y de principios sólidos. Me esfuerzo constantemente para ofrecer lo mejor de mí, con el objetivo de alcanzar las metas que me propongo de manera efectiva y eficiente.',
    footerDescription: 'Conocimientos en desarrollo web, soporte técnico y administración de sistemas, aplicados según las necesidades de cada proyecto.',
    heroBadges: [
        {
            id: 'frontend',
            title: 'Frontend',
            subtitle: 'React · TypeScript',
            icon: 'bi bi-code-slash',
            position: 'top',
        },
        {
            id: 'ui',
            title: 'UI cuidada',
            subtitle: 'Responsive first',
            icon: 'bi bi-stars',
            position: 'bottom',
        },
    ]
} satisfies Profile;

export const studiesSection = {
    title: 'Formación académica.',
    description: 'Un recorrido por las etapas que contribuyeron a construir mi base académica y profesional.'
} as const;

export const studies = [
    {
        id: 'primary-school',
        education: 'Educación primaria',
        period: '2001 - 2008',
        institution: 'Escuela Fiscal Mixta “Juan León Mera”',
        color: '#9C27B0',
        icon: 'bi bi-mortarboard-fill',
    },
    {
        id: 'secondary-school',
        education: 'Educación secundaria',
        period: '2009 - 2015',
        institution: 'Unidad Educativa Fiscal “Veintitrés de Octubre”',
        degree: 'Bachiller en Ciencias',
        color: '#607D8B',
        icon: 'bi bi-mortarboard-fill',
    },
    {
        id: 'university',
        education: 'Educación superior',
        period: '2016 - 2021',
        institution: 'Universidad Laica Eloy Alfaro de Manabí',
        degree: 'Ingeniero en Sistemas',
        color: '#FF9800',
        icon: 'bi bi-mortarboard-fill',
    }
] satisfies readonly Study[];
