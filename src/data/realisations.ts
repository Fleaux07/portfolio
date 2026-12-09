export interface Realisation {
  slug: string;
  title: string;
  description: string;
  tags?: string[];
  href?: string;
  date?: string;
}

export const REALISATIONS: Realisation[] = [
  {
    slug: "paris-match",
    title: "Stage — Paris Match",
    description: "Contexte, environnement technologique et missions réalisées pendant le stage chez Paris Match.",
    tags: ["Stage"],
    href: "/realisations/paris-match",
    date: "Mai – Juin 2026",
  },
  {
    slug: "jeu-video",
    title: "Jeu vidéo",
    description: "Jeu vidéo en 3D développé en C# : escalade, corde et saut.",
    tags: ["C#"],
    href: "/realisations/jeu-video",
  },
];
