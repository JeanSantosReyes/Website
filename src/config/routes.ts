import type { ComponentType } from 'react';
import { AboutPage, HomePage, PortfolioPage } from '../pages';

export interface AppRoute {
    id: string;
    path: string;
    label: string;
    title: string;
    component: ComponentType;
}

export const appRoutes = [
    {
        id: 'home',
        path: '/',
        label: 'Inicio',
        title: 'Inicio',
        component: HomePage,
    },
    {
        id: 'about',
        path: '/about',
        label: 'Acerca de mí',
        title: 'Sobre mí',
        component: AboutPage,
    },
    {
        id: 'portfolio',
        path: '/portfolio',
        label: 'Proyectos',
        title: 'Proyectos y experiencia',
        component: PortfolioPage,
    },
] satisfies readonly AppRoute[];
