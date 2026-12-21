// Textes de l'interface et adresses des pages, en français et en anglais.
export type Langue = 'fr' | 'en';
export type Modalite = 'licence' | 'codeveloppement' | 'startup';

const base = import.meta.env.BASE_URL;

export const urls = {
  accueil: (l: Langue) => (l === 'fr' ? base : `${base}en/`),
  techno: (l: Langue, id: string) => (l === 'fr' ? `${base}projets/${id}/` : `${base}en/technologies/${id}/`),
  confidentialite: (l: Langue) => (l === 'fr' ? `${base}confidentialite/` : `${base}en/privacy/`),
};

export const textes = {
  fr: {
    titreSite: 'Portefeuille de technologies',
    description:
      'Technologies brevetées issues de la recherche publique, proposées en licence ou en codéveloppement par SATT Nord.',
    autreLangue: 'English',
    autreLangueCode: 'en',
    allerAuContenu: 'Aller au contenu',
    ecrireA: (nom: string) => `Écrire à ${nom}`,
    modalites: { licence: 'Licence', codeveloppement: 'Codéveloppement', startup: 'Création de startup' } as Record<Modalite, string>,

    accueilTitre: 'Technologies brevetées à licencier ou à co-développer',
    accueilTexte:
      "Ces technologies sont issues de laboratoires de recherche publique et accompagnées par SATT Nord jusqu'à leur transfert vers l'industrie. Chaque page présente la technologie, son niveau de maturité et son brevet, avec la fiche à télécharger en PDF.",
    disponibles: (n: number) => `${n} technologies disponibles`,
    filtrerPar: 'Afficher par modalité de partenariat',
    toutes: 'Toutes',
    colonnes: { techno: 'Technologie', domaine: 'Domaine', maturite: 'Maturité', brevet: 'Brevet', modalites: 'Modalités' },
    aucune: 'Aucune technologie pour cette modalité pour le moment.',

    toutesLesTechnos: 'Toutes les technologies',
    telechargerFiche: 'Télécharger la fiche',
    infoPdf: (taille: string, autreLangue: boolean) => (autreLangue ? `PDF en anglais, ${taille}` : `PDF, ${taille}`),
    unite: 'Ko',
    demanderFiche: 'Demander la fiche technique',
    sujetInfo: (t: string) => `${t} : demande d'information`,
    sujetFiche: (t: string) => `${t} : demande de fiche technique`,
    specs: {
      domaine: 'Domaine',
      maturite: 'Maturité',
      pi: 'Propriété intellectuelle',
      modalites: 'Modalités proposées',
    },
    savoirFaire: 'Savoir-faire',
    question: (t: string) => `Une question sur ${t}, un besoin d'essai ou de démonstration ?`,
    trlAria: (n: number) => `Maturité : TRL ${n} sur 9`,

    piedTitre: 'Parlons de votre projet',
    fonction: 'Business developer, SATT Nord',
    pays: null as string | null,
    suiviActif: 'Ce site mesure les consultations pour le suivi commercial.',
    mentions: 'Mentions légales et confidentialité',

    introuvable: "Cette page n'existe pas ou a été déplacée.",
    voirToutes: 'Voir toutes les technologies',
  },

  en: {
    titreSite: 'Technology portfolio',
    description:
      'Patented technologies from public research, available from SATT Nord for licensing or co-development.',
    autreLangue: 'Français',
    autreLangueCode: 'fr',
    allerAuContenu: 'Skip to content',
    ecrireA: (nom: string) => `Email ${nom}`,
    modalites: { licence: 'Licensing', codeveloppement: 'Co-development', startup: 'Startup creation' } as Record<Modalite, string>,

    accueilTitre: 'Patented technologies to license or co-develop',
    accueilTexte:
      'These technologies come from public research laboratories and are supported by SATT Nord through to their transfer to industry. Each page presents the technology, its maturity level and its patent, with a technical sheet to download as a PDF.',
    disponibles: (n: number) => `${n} technologies available`,
    filtrerPar: 'Show by partnership model',
    toutes: 'All',
    colonnes: { techno: 'Technology', domaine: 'Field', maturite: 'Maturity', brevet: 'Patent', modalites: 'Partnership' },
    aucune: 'No technology for this partnership model yet.',

    toutesLesTechnos: 'All technologies',
    telechargerFiche: 'Download the technical sheet',
    infoPdf: (taille: string, autreLangue: boolean) => (autreLangue ? `PDF in French, ${taille}` : `PDF, ${taille}`),
    unite: 'KB',
    demanderFiche: 'Request the technical sheet',
    sujetInfo: (t: string) => `${t}: information request`,
    sujetFiche: (t: string) => `${t}: technical sheet request`,
    specs: {
      domaine: 'Field',
      maturite: 'Maturity',
      pi: 'Intellectual property',
      modalites: 'Partnership models',
    },
    savoirFaire: 'Know-how',
    question: (t: string) => `A question about ${t}, or a need for a trial or demonstration?`,
    trlAria: (n: number) => `Maturity: TRL ${n} of 9`,

    piedTitre: "Let's talk about your project",
    fonction: 'Business developer, SATT Nord',
    pays: 'France' as string | null,
    suiviActif: 'This site measures page views for business follow-up.',
    mentions: 'Legal notice and privacy',

    introuvable: 'This page does not exist or has moved.',
    voirToutes: 'See all technologies',
  },
};

export type Textes = (typeof textes)['fr'];

export function listeModalites(l: Langue, m: Modalite[]): string {
  return m.map((x, i) => (i === 0 ? textes[l].modalites[x] : textes[l].modalites[x].toLowerCase())).join(', ');
}
