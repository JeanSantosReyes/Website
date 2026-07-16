import type { Skill } from '../interfaces';

export const skills: readonly Skill[] = [
    {
        id: 'technical-support',
        title: 'Soporte informático',
        icon: 'bi bi-tools',
        kind: 'list',
        items: [
            { id: 'formatting', text: 'Formateos (PC/Laptop)' },
            { id: 'operating-system', text: 'Instalación de S.O.' },
            { id: 'software', text: 'Instalación de software' },
        ]
    },
    {
        id: 'equipment-maintenance',
        title: 'Mantenimiento de equipos',
        icon: 'bi bi-wrench-adjustable',
        kind: 'text',
        text: 'Realizo mantenimiento preventivo y correctivo en computadores, desde la limpieza, el diagnóstico y la optimización hasta la solución de fallas y el reemplazo de componentes cuando es necesario.'
    },
    {
        id: 'frontend-development',
        title: 'Desarrollador Frontend Jr',
        icon: 'bi bi-pc-display-horizontal',
        kind: 'text',
        text: 'Desarrollador Frontend Jr. de aplicaciones web, utilizando la librería de React y TypeScript. Mi enfoque es crear interfaces interactivas y amigables, con el objetivo de brindar soluciones modernas y eficientes que mejoren la experiencia del usuario.'
    },
    {
        id: 'database-design',
        title: 'Diseño de Base de Datos',
        icon: 'bi bi-server',
        kind: 'text',
        text: 'Como profesional, entiendo la importancia de un diseño eficiente para garantizar la precisión de la información, la fácil recuperación de datos y la gestión para maximizar la eficiencia y la calidad de la información almacenada.'
    },
    {
        id: 'server-administration',
        title: 'Administración de servidores',
        icon: 'bi bi-hdd-rack-fill',
        kind: 'text',
        text: 'Conocimientos en instalación, administración, soporte y mantenimiento de sistemas informáticos y servidores virtuales (VM).'
    },
    {
        id: 'tool-consulting',
        title: 'Asesoría en Herramientas',
        icon: 'bi bi-windows',
        kind: 'text',
        text: 'Ofrezco soluciones óptimas a los problemas del cliente, brindando servicios de gestión y administración de equipos, destacando en la asesoría de herramientas informáticas para maximizar la eficiencia y productividad.'
    }
];
