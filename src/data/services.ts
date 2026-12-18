export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: "📚",
    title: "Éducation et accompagnement des enfants",
    description:
      "Soutien à la scolarisation et au développement des enfants vulnérables à travers la cantine scolaire, les kits scolaires et le projet École de l'Avenir Radieux.",
    features: [
      "Cantine scolaire (50+ enfants)",
      "Kits scolaires (100 distribués, objectif 500+/an)",
      "École de l'Avenir Radieux (projet à développer)",
      "Éveil et accompagnement éducatif",
    ],
    color: "from-green-500 to-green-700",
  },
  {
    id: 2,
    icon: "🤝",
    title: "Protection sociale et solidarité",
    description:
      "Accompagnement des personnes âgées isolées et des familles en situation de vulnérabilité pour renforcer la solidarité communautaire.",
    features: [
      "Visites à domicile et aide alimentaire",
      "Accès aux soins de santé",
      "Soutien aux familles vulnérables (200+ familles)",
      "Accompagnement des personnes âgées (100+)",
    ],
    color: "from-purple-500 to-purple-700",
  },
  {
    id: 3,
    icon: "👩",
    title: "Autonomisation des femmes",
    description:
      "Formation et accompagnement des femmes en situation de vulnérabilité pour favoriser leur autonomie économique et sociale.",
    features: [
      "Formations professionnelles (200 femmes formées)",
      "Appui à la création d'activités génératrices de revenus",
      "Coupe et couture, cuisine, autres métiers",
      "Renforcement des capacités et de l'estime de soi",
    ],
    color: "from-pink-500 to-pink-700",
  },
  {
    id: 4,
    icon: "🌱",
    title: "Développement communautaire et économique",
    description:
      "Mobilisation des jeunes et des communautés autour d'initiatives locales de développement, notamment le projet TAMIA.",
    features: [
      "Projet TAMIA (sport et jeunesse)",
      "Initiatives agricoles et économiques",
      "Mobilisation citoyenne et participation locale",
      "Partenariats locaux et internationaux",
    ],
    color: "from-blue-500 to-blue-700",
  },
  {
    id: 5,
    icon: "🌳",
    title: "Environnement et développement durable",
    description:
      "Actions de reboisement et de sensibilisation pour protéger l'environnement de Ranotsara Nord et promouvoir un développement durable.",
    features: [
      "Campagnes de reboisement (objectif 1 000+ arbres)",
      "Sensibilisation communautaire",
      "Actions de propreté et d'assainissement",
      "Protection de la biodiversité locale",
    ],
    color: "from-emerald-500 to-teal-600",
  },
];
