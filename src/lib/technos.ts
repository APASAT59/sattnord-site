import { getCollection, type CollectionEntry } from 'astro:content';
import type { Langue, Modalite } from '../i18n';

export interface Techno {
  id: string;
  titre: string;
  accroche: string;
  domaine: string;
  modalites: Modalite[];
  trl: number;
  stade: string;
  brevet?: { numero: string; lien?: string; priorite?: string };
  fiche_pdf?: string;
  // true si la fiche proposée n'est pas dans la langue de la page
  fiche_autre_langue: boolean;
  figure: CollectionEntry<'projets'>['data']['figure'];
  ordre: number;
  // Entrée Markdown dont le corps est affiché
  entree: CollectionEntry<'projets'> | CollectionEntry<'projetsEn'>;
}

export async function getTechnos(langue: Langue): Promise<Techno[]> {
  const fr = await getCollection('projets', ({ data }) => data.publie);
  const en = langue === 'en' ? await getCollection('projetsEn') : [];

  const liste: Techno[] = [];
  for (const e of fr) {
    const d = e.data;
    if (langue === 'fr') {
      liste.push({ id: e.id, ...d, fiche_autre_langue: false, entree: e });
      continue;
    }
    const t = en.find((x) => x.id === e.id);
    if (!t) continue;
    liste.push({
      id: e.id,
      titre: t.data.titre ?? d.titre,
      accroche: t.data.accroche,
      domaine: t.data.domaine,
      modalites: d.modalites,
      trl: d.trl,
      stade: t.data.stade,
      brevet: d.brevet ? { ...d.brevet, priorite: t.data.priorite } : undefined,
      fiche_pdf: t.data.fiche_pdf ?? d.fiche_pdf,
      fiche_autre_langue: !t.data.fiche_pdf && Boolean(d.fiche_pdf),
      figure: d.figure,
      ordre: d.ordre,
      entree: t,
    });
  }
  return liste.sort((a, b) => a.ordre - b.ordre);
}
