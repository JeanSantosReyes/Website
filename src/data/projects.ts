import type { Project } from '../interfaces';
import {
    calendarAppImage,
    crudFirebaseImage,
    crudServerImage,
    gifsAppImage,
    journalAppImage,
    mapsImage,
    pizzaAppImage,
    pokeAppImage,
    rickAndMortyAdvancedImage,
    rickAndMortyImage,
    storageFileAppImage,
} from '../assets/images';

export const projectsPage = {
    title: 'Una muestra de lo que he creado.',
    description: 'Una selección de proyectos desarrollados a lo largo de mi recorrido, cada uno con objetivos, retos y aprendizajes distintos.',
    counterLabel: 'proyectos publicados'
} as const;

export const projects = [
    {
        id: 'rick-and-morty-advanced',
        title: 'Rick And Morty Advanced',
        imageUrl: rickAndMortyAdvancedImage,
        imageWidth: 1200,
        imageHeight: 637,
        url: 'https://rickandmortyapp-santosjeandx.netlify.app/'
    },
    {
        id: 'storage-file-app',
        title: 'StorageFileApp',
        imageUrl: storageFileAppImage,
        imageWidth: 1200,
        imageHeight: 917,
        url: 'https://github.com/JeanSantosReyes/Storage-File-Frontend'
    },
    {
        id: 'calendar-app',
        title: 'CalendarApp',
        imageUrl: calendarAppImage,
        imageWidth: 1200,
        imageHeight: 639,
        url: 'https://servidor-calendarapp.onrender.com/'
    },
    {
        id: 'rick-and-morty',
        title: 'Rick And Morty',
        imageUrl: rickAndMortyImage,
        imageWidth: 1200,
        imageHeight: 638,
        url: 'https://rickandmorty-santosjeandx.netlify.app/'
    },
    {
        id: 'journal-app',
        title: 'JournalApp',
        imageUrl: journalAppImage,
        imageWidth: 1200,
        imageHeight: 639,
        url: 'https://journal-app-santosjeandx.netlify.app/'
    },
    {
        id: 'crud-firebase',
        title: 'CRUD Firebase',
        imageUrl: crudFirebaseImage,
        imageWidth: 1200,
        imageHeight: 633,
        url: 'https://crud-firebase-santosjeandx.netlify.app/'
    },
    {
        id: 'pizza-app',
        title: 'PizzaApp',
        imageUrl: pizzaAppImage,
        imageWidth: 1200,
        imageHeight: 638,
        url: 'https://pizza-app-santosjeandx.netlify.app/'
    },
    {
        id: 'crud-server',
        title: 'CRUD Server',
        imageUrl: crudServerImage,
        imageWidth: 1200,
        imageHeight: 635,
        url: 'https://server-crud.onrender.com/'
    },
    {
        id: 'poke-app',
        title: 'PokeApp',
        imageUrl: pokeAppImage,
        imageWidth: 1200,
        imageHeight: 638,
        url: 'https://pokeapp-santosjeandx.netlify.app/'
    },
    {
        id: 'gifs-app',
        title: 'GifsApp',
        imageUrl: gifsAppImage,
        imageWidth: 1200,
        imageHeight: 639,
        url: 'https://gifapp-react-santosjeandx.netlify.app/'
    },
    {
        id: 'maps',
        title: 'Maps',
        imageUrl: mapsImage,
        imageWidth: 1200,
        imageHeight: 639,
        url: 'https://maps-santosjeandx.netlify.app/'
    },
] satisfies readonly Project[];
