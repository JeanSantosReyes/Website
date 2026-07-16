type SocialPlacement = 'hero' | 'footer';

export interface SocialLink {
    id: string;
    label: string;
    url: string;
    icon: string;
    color: string;
    heroColor?: string;
    heroImageUrl?: string;
    placements: readonly SocialPlacement[];
}

interface SkillListItem {
    id: string;
    text: string;
}

interface SkillBase {
    id: string;
    title: string;
    icon: string;
}

export type Skill = SkillBase & (
    | { kind: 'text'; text: string }
    | { kind: 'list'; items: readonly SkillListItem[] }
);

export interface Profile {
    name: string;
    role: string;
    introduction: string;
    footerDescription: string;
    heroBadges: readonly HeroBadge[];
}

interface HeroBadge {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    position: 'top' | 'bottom';
}

export interface Study {
    id: string;
    education: string;
    period: string;
    institution: string;
    degree?: string;
    color: string;
    icon: string;
}

export interface Experience {
    id: string;
    place: string;
    description: string;
    color: string;
    icon: string;
}

export interface Project {
    id: string;
    title: string;
    imageUrl: string;
    imageWidth: number;
    imageHeight: number;
    url: string;
}

export interface HomeCta {
    kicker: string;
    title: string;
    linkLabel: string;
}
