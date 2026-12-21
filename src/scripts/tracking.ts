/**
 * Suivi des lectures avec PostHog (hébergement UE), actif seulement si SITE.posthog.cle est renseignée.
 *
 * Lien par prospect : ajouter ?p=<identifiant> à l'adresse partagée,
 * ex. https://sattnord.github.io/projets/commando/?p=ford-motor
 * L'identifiant reste dans l'adresse et est recopié sur les liens internes.
 * PostHog tourne en mémoire seule : aucun cookie ni stockage sur l'appareil du visiteur.
 *
 * Événements :
 *  - $pageview               (PostHog) à l'ouverture de chaque page
 *  - temps_lecture           secondes de lecture effective (onglet visible), envoyées à chaque sortie d'onglet : additionner
 *  - fiche_pdf_telechargee   clic sur un lien data-track="pdf"
 *  - contact_clic            clic sur un lien data-track="contact" (data-intention : contact | fiche)
 * Toutes les propriétés portent : prospect, page, techno, langue (fr | en).
 */
import type { PostHog } from 'posthog-js';
import { SITE } from '../site.config';

type Props = Record<string, string | number | boolean | null>;

const brut = new URLSearchParams(location.search).get('p');
const prospect = brut ? brut.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(0, 80) || null : null;
const techno = document.body.dataset.techno ?? null;
const langue = document.documentElement.lang || null;

let posthog: PostHog | null = null;
const enAttente: Array<[string, Props, boolean]> = [];

function envoyer(evenement: string, props: Props, sortie: boolean) {
  posthog?.capture(evenement, props, sortie ? { transport: 'sendBeacon', send_instantly: true } : { send_instantly: true });
}

export function track(evenement: string, props: Props = {}, sortie = false): void {
  const complet: Props = { prospect, page: location.pathname, techno, langue, ...props };
  if (import.meta.env.DEV) console.debug('[suivi]', evenement, complet);
  if (posthog) envoyer(evenement, complet, sortie);
  else enAttente.push([evenement, complet, sortie]);
}

// Recopie ?p= sur les liens internes pour suivre le prospect d'une page à l'autre.
if (prospect) {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin && !url.searchParams.has('p') && !url.pathname.endsWith('.pdf')) {
      url.searchParams.set('p', prospect);
      a.href = url.toString();
    }
  }
}

if (SITE.posthog.cle) {
  import('posthog-js').then(({ default: ph }) => {
    ph.init(SITE.posthog.cle, {
      api_host: SITE.posthog.hote,
      persistence: 'memory',
      person_profiles: 'identified_only',
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      bootstrap: prospect ? { distinctID: prospect, isIdentifiedID: true } : undefined,
    });
    ph.register({ prospect, techno, langue });
    posthog = ph;
    for (const [e, p, s] of enAttente.splice(0)) envoyer(e, p, s);
  });
}

// Temps de lecture : ne compte que lorsque l'onglet est visible.
let visibleDepuis: number | null = document.visibilityState === 'visible' ? performance.now() : null;
function envoyerTemps() {
  if (visibleDepuis === null) return;
  const secondes = Math.round((performance.now() - visibleDepuis) / 1000);
  visibleDepuis = null;
  if (secondes > 0) track('temps_lecture', { secondes }, true);
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') envoyerTemps();
  else visibleDepuis = performance.now();
});
addEventListener('pagehide', envoyerTemps);

document.addEventListener('click', (e) => {
  const lien = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-track]');
  if (!lien) return;
  if (lien.dataset.track === 'pdf') {
    track('fiche_pdf_telechargee', { fichier: lien.pathname.split('/').pop() ?? null });
  } else if (lien.dataset.track === 'contact') {
    track('contact_clic', { intention: lien.dataset.intention ?? 'contact' });
  }
});
