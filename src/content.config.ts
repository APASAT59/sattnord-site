import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un fichier Markdown par technologie dans src/content/projets/.
// Le nom du fichier devient l'adresse de la page : commando.md -> /sattnord/projets/commando/
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    titre: z.string(),
    accroche: z.string(),
    // Modalités proposées au partenaire
    modalites: z.array(z.enum(['licence', 'codeveloppement', 'startup'])).min(1),
    domaine: z.string(),
    trl: z.number().int().min(1).max(9).optional(),
    propriete_intellectuelle: z.string().optional(),
    // Nom du fichier PDF déposé dans public/fiches/
    fiche_pdf: z.string().optional(),
    // false = page non générée (brouillon)
    publie: z.boolean().default(false),
    ordre: z.number().default(100),
  }),
});

export const collections = { projets };
