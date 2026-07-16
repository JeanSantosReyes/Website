import type { SocialLink } from '../interfaces';
import { gmailImage } from '../assets/images';

export const emailContact: SocialLink = {
    id: 'email',
    label: 'Correo electrónico',
    url: 'mailto:santosjeandx@gmail.com',
    icon: 'bi bi-envelope-fill',
    color: '#ff8c00',
    heroImageUrl: gmailImage,
    placements: ['hero'],
};

const socialNetworks: readonly SocialLink[] = [
    emailContact,
    {
        id: 'facebook',
        label: 'Facebook',
        url: 'https://www.facebook.com/jeansantosdx',
        icon: 'bi bi-facebook',
        color: '#3b5998',
        placements: ['footer'],
    },
    {
        id: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/jean.santos_dx',
        icon: 'bi bi-instagram',
        color: '#d6249f',
        placements: ['footer'],
    },
    {
        id: 'whatsapp',
        label: 'WhatsApp',
        url: 'https://tinyurl.com/WhatsAppJS',
        icon: 'bi bi-whatsapp',
        color: '#46c655',
        placements: ['footer'],
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/jean-santos97',
        icon: 'bi bi-linkedin',
        color: '#0e76a8',
        placements: ['hero', 'footer'],
    },
    {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/JeanSantosReyes',
        icon: 'bi bi-github',
        color: '#171515',
        heroColor: '#ffffff',
        placements: ['hero', 'footer'],
    }
];

export const heroSocialLinks = socialNetworks.filter(({ placements }) => placements.includes('hero'));
export const footerSocialLinks = socialNetworks.filter(({ placements }) => placements.includes('footer'));
