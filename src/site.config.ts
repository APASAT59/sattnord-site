// Réglages généraux du site (les textes d'interface sont dans src/i18n.ts).
export const SITE = {
  organisation: 'SATT Nord',

  contact: {
    nom: 'Alexis Paccou',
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
    cle: 'phc_A6h6Hb8t4icCcsH2UCAygGsH6miSzeUjfJUWQVBEhMhj',
    hote: 'https://eu.i.posthog.com',
  },

  // false tant que le site n'est pas validé : les moteurs de recherche ne l'indexent pas
  indexable: false,
};
