/**
 * Suivi des lectures, prévu pour être branché sur un outil de statistiques (non encore choisi).
 *
 * Lien par prospect : ajouter ?p=<identifiant> à l'adresse partagée,
 * ex. https://apasat59.github.io/sattnord/projets/commando/?p=ford-motor
 * L'identifiant reste dans l'adresse et est recopié sur les liens internes :
 * rien n'est enregistré sur l'appareil du visiteur par ce script.
 *
 * Événements envoyés :
 *  - page_vue                 à l'ouverture d'une page
 *  - temps_lecture            à la sortie, en secondes de lecture effective (onglet visible)
 *  - fiche_pdf_telechargee    clic sur un lien marqué data-track="pdf"
 *  - contact_clic             clic sur un lien marqué data-track="contact"
 */

type Props = Record<string, string | number | boolean | null>;

const prospect = new URLSearchParams(location.search).get('p');

export function track(event: string, props: Props = {}): void {
  const payload = { event, prospect, page: location.pathname, ...props };
  // À remplacer par l'appel à l'outil de statistiques.
  if (import.meta.env.DEV) console.debug('[track]', payload);
}

// Recopie ?p= sur les liens internes pour suivre le prospect d'une page à l'autre.
if (prospect) {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin && !url.searchParams.has('p')) {
      url.searchParams.set('p', prospect);
      a.href = url.toString();
    }
  }
}

track('page_vue', { titre: document.title });

// Temps de lecture : ne compte que lorsque l'onglet est visible.
let visibleDepuis = document.visibilityState === 'visible' ? performance.now() : null;
let cumul = 0;
let envoye = false;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && visibleDepuis !== null) {
    cumul += performance.now() - visibleDepuis;
    visibleDepuis = null;
  } else if (document.visibilityState === 'visible') {
    visibleDepuis = performance.now();
  }
});
addEventListener('pagehide', () => {
  if (envoye) return;
  envoye = true;
  if (visibleDepuis !== null) cumul += performance.now() - visibleDepuis;
  track('temps_lecture', { secondes: Math.round(cumul / 1000) });
});

document.addEventListener('click', (e) => {
  const lien = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-track]');
  if (!lien) return;
  if (lien.dataset.track === 'pdf') track('fiche_pdf_telechargee', { fichier: lien.getAttribute('href') });
  if (lien.dataset.track === 'contact') track('contact_clic');
});
