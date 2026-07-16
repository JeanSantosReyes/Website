import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { AppRoute } from '../../config/routes';

interface Props {
    appName: string;
    routes: readonly Pick<AppRoute, 'path' | 'title'>[];
}

const TitleManager = ({ appName, routes }: Props) => {
    const { pathname } = useLocation();

    useEffect(() => {
        const pageTitle = routes.find((route) => route.path === pathname)?.title ?? 'Página no encontrada';
        document.title = `${pageTitle} | ${appName}`;
    }, [appName, pathname, routes]);

    return null;
};

export default TitleManager;
