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
      "VALORIA est une ONG internationale active dans le développement rural et l'accompagnement des initiatives agricoles et économiques. ATM Madagascar entretient avec cette organisation un partenariat actif, centré sur l'autonomisation économique des femmes, l'agriculture et la formation à Ranotsara Nord.",
    logo: "/images/partners/valoria.png",
    status: "confirmé",
  },
  {
    id: 2,
    name: "La Vie Devant Toi (LVDT)",
    type: "Association",
    country: "France 🇫🇷",
    description:
      "La Vie Devant Toi est une association engagée dans l'accompagnement des mères célibataires et des jeunes filles en difficulté. ATM Madagascar poursuit avec cette structure des échanges en vue de développer des formations et un accompagnement adaptés aux bénéficiaires de Ranotsara Nord.",
    logo: "/images/partners/lvdt.png",
    status: "en cours",
  },
  {
    id: 3,
    name: "ONG Fahazavana",
    type: "ONG",
    country: "Madagascar 🇲🇬",
    description:
      "L'ONG Fahazavana est une organisation malgache œuvrant dans le développement communautaire. ATM Madagascar entretient avec cette organisation une relation de collaboration, avec des perspectives d'actions conjointes au service des communautés vulnérables.",
    logo: "/images/partners/fahazavana.png",
    status: "en cours",
  },
  {
    id: 4,
    name: "La Guilde Européenne du Raid",
    type: "ONG Internationale",
    country: "France 🇫🇷",
    description:
      "La Guilde Européenne du Raid est une organisation française accompagnant les associations dans l'accueil de volontaires en Service Civique. ATM Madagascar a engagé une démarche d'agrément auprès de cette organisation en vue de développer l'accueil de volontaires.",
    logo: "/images/partners/la-guilde.png",
    status: "en cours",
  },
  {
    id: 5,
    name: "CODIC",
    type: "Réseau d'ONG",
    country: "RDC 🇨🇩",
    description:
      "Le CODIC (Collectif de Développement Intégré au Congo) est un réseau d'organisations congolaises engagées dans le développement communautaire. ATM Madagascar poursuit des échanges avec cette structure en vue d'explorer les possibilités de collaboration.",
    logo: "/images/partners/codic.png",
    status: "en cours",
  },
  {
    id: 6,
    name: "GCC — Global Compassion Coalition",
    type: "Réseau International",
    country: "International 🌍",
    description:
      "La Global Compassion Coalition est un réseau international promouvant la compassion, le leadership humain et le développement communautaire. ATM Madagascar participe activement à cet espace communautaire international via la plateforme HomeGround et le programme GCC Connectors.",
    logo: "/images/partners/gcc.png",
    status: "en cours",
  },
  {
    id: 7,
    name: "OEMC",
    type: "Institution Publique",
    country: "Madagascar 🇲🇬",
    description:
      "L'Office de l'Éducation de Masse et du Civisme (OEMC) est une institution publique malgache. ATM Madagascar a engagé des échanges avec cette institution en vue de développer une collaboration, dont la formalisation à travers une convention est actuellement en cours.",
    logo: "/images/partners/oemc.png",
    status: "en cours",
  },
  {
    id: 8,
    name: "France Volontaires",
    type: "Organisme Public",
    country: "France 🇫🇷",
    description:
      "France Volontaires est la plateforme française du volontariat international d'échange et de solidarité. ATM Madagascar envisage avec cet organisme des perspectives de collaboration autour du volontariat.",
    logo: "/images/partners/france-volontaires.png",
    status: "potentiel",
  },
  {
    id: 9,
    name: "France Volontaires Madagascar",
    type: "Organisme Public",
    country: "Madagascar 🇲🇬",
    description:
      "France Volontaires Madagascar est l'antenne malgache de France Volontaires, espace de volontariats à Madagascar. ATM Madagascar envisage avec cette structure des perspectives de collaboration autour du volontariat.",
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
