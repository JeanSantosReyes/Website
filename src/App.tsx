import { Route, Routes } from 'react-router-dom';
import { appRoutes } from './config/routes';
import { Footer, Navbar, ScrollTop, TitleManager } from './components';
import { emailContact, footerSocialLinks, profile } from './data';
import { PageNotFound } from './pages';

const App = () => (
  <>
    {/* Navegación principal */}
    <Navbar routes={appRoutes} />

    {/* Título dinámico de cada página */}
    <TitleManager appName={profile.name} routes={appRoutes} />

    {/* Contenido correspondiente a la ruta actual */}
    <Routes>
      {appRoutes.map(({ id, path, component: Page }) => (
        <Route path={path} element={<Page />} key={id} />
      ))}
      <Route path='*' element={<PageNotFound />} />
    </Routes>

    {/* Pie de página global */}
    <Footer contact={emailContact} links={footerSocialLinks} profile={profile} />

    {/* Botón para volver al inicio de la página */}
    <ScrollTop />
  </>
);

export default App;
