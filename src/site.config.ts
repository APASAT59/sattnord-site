// Réglages généraux du site.
export const SITE = {
  titre: 'Portefeuille de technologies',
  organisation: 'SATT Nord',
  description:
    'Technologies brevetées issues de la recherche publique, proposées en licence ou en codéveloppement par SATT Nord.',

  contact: {
    nom: 'Alexis Paccou',
    fonction: 'Business developer, SATT Nord',
    email: 'alexis.paccou@sattnord.fr',
    telephone: '+33 6 17 04 01 76',
  },

  adresse: {
    lignes: ['SATT Nord', 'Immeuble Centrale Gare', '25 avenue Charles Saint-Venant', '59800 Lille'],
    site: 'https://www.sattnord.fr',
  },

  // Statistiques PostHog (hébergement UE). Laisser la clé vide désactive tout suivi.
  // La clé de projet PostHog (phc_…) est publique par nature : elle peut figurer ici.
  posthog: {
    cle: '',
    hote: 'https://eu.i.posthog.com',
  },

  // false tant que le site n'est pas validé : les moteurs de recherche ne l'indexent pas
  indexable: false,
};

export const MODALITES = {
  licence: 'Licence',
  codeveloppement: 'Codéveloppement',
  startup: 'Création de startup',
} as const;

export type Modalite = keyof typeof MODALITES;
