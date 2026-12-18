export interface Partner {
  id: number;
  name: string;
  type: string;
  country: string;
  description: string;
  logo: string;
  status: "confirmé" | "en cours" | "potentiel";
}

export const partners: Partner[] = [
  {
    id: 1,
    name: "VALORIA",
    type: "ONG Internationale",
    country: "France 🇫🇷",
    description:
      "ONG partenaire officiel d'ATM Madagascar. Collaboration active autour de l'autonomisation des femmes, de l'agriculture et de la formation à Ranotsara Nord. Première mission réalisée en décembre 2026.",
    logo: "/images/partners/valoria.png",
    status: "confirmé",
  },
  {
    id: 2,
    name: "La Vie Devant Toi (LVDT)",
    type: "Association",
    country: "France 🇫🇷",
    description:
      "Association partenaire pour des formations destinées aux mères célibataires et aux jeunes filles en difficulté (coupe et couture, cuisine chinoise). Collaboration en cours.",
    logo: "/images/partners/lvdt.png",
    status: "en cours",
  },
  {
    id: 3,
    name: "ONG Fahazavana",
    type: "ONG",
    country: "Madagascar 🇲🇬",
    description:
      "ONG malgache partenaire. Mission prévue en janvier 2027 (reportée en raison des fortes pluies). Collaboration en cours.",
    logo: "/images/partners/fahazavana.png",
    status: "en cours",
  },
  {
    id: 4,
    name: "La Guilde Européenne du Raid",
    type: "ONG Internationale",
    country: "France 🇫🇷",
    description:
      "Organisation française accompagnant les associations dans l'accueil de volontaires en Service Civique. Démarche d'agrément en cours.",
    logo: "/images/partners/la-guilde.png",
    status: "en cours",
  },
  {
    id: 5,
    name: "CODIC",
    type: "Réseau d'ONG",
    country: "RDC 🇨🇩",
    description:
      "Collectif de Développement Intégré au Congo — Réseau d'organisations congolaises. Discussions en cours pour un partenariat.",
    logo: "/images/partners/codic.png",
    status: "en cours",
  },
  {
    id: 6,
    name: "GCC Connectors",
    type: "Réseau International",
    country: "International 🌍",
    description:
      "Global Compassion Coalition — Réseau international promouvant la compassion, le leadership humain et le développement communautaire. Inscription en cours.",
    logo: "/images/partners/gcc.png",
    status: "en cours",
  },
  {
    id: 7,
    name: "France Volontaires",
    type: "Organisme Public",
    country: "France 🇫🇷",
    description:
      "Plateforme française du volontariat international d'échange et de solidarité. Partenaire potentiel.",
    logo: "/images/partners/france-volontaires.png",
    status: "potentiel",
  },
  {
    id: 8,
    name: "France Volontaires Madagascar",
    type: "Organisme Public",
    country: "Madagascar 🇲🇬",
    description:
      "Antenne malgache de France Volontaires — espace volontariats à Madagascar. Partenaire potentiel.",
    logo: "/images/partners/france-volontaires-mg.png",
    status: "potentiel",
  },
];

export const partnerTypes = [
  {
    icon: "💰",
    title: "Partenaires financiers",
    description: "Organisations soutenant financièrement nos projets.",
  },
  {
    icon: "🤝",
    title: "Partenaires techniques",
    description: "Organisations apportant leur expertise technique.",
  },
  {
    icon: "🌍",
    title: "ONG internationales",
    description: "Organisations internationales de solidarité.",
  },
  {
    icon: "🏛️",
    title: "Institutions publiques",
    description: "Institutions gouvernementales et publiques.",
  },
  {
    icon: "🏢",
    title: "Entreprises RSE",
    description: "Entreprises engagées dans la responsabilité sociale.",
  },
  {
    icon: "🎓",
    title: "Établissements scolaires",
    description: "Écoles et universités partenaires.",
  },
];
