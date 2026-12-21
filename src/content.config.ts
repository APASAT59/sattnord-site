import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Une technologie = un fichier Markdown dans src/content/projets/.
// Le nom du fichier donne l'adresse : commando.md -> /projets/commando/
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    titre: z.string(),
    // Une phrase : ce que la technologie apporte
    accroche: z.string(),
    domaine: z.string(),
    modalites: z.array(z.enum(['licence', 'codeveloppement', 'startup'])).min(1),
    trl: z.number().int().min(1).max(9),
    stade: z.string(),
    brevet: z
      .object({
        numero: z.string(),
        lien: z.url().optional(),
        priorite: z.string().optional(),
      })
      .optional(),
    // Nom du fichier PDF déposé dans public/fiches/ (absent = fiche sur demande)
    fiche_pdf: z.string().optional(),
    // Dessin affiché à côté du nom (voir src/components/Figure.astro)
    figure: z.enum(['convertisseur', 'radio', 'memoire', 'peigne', 'generique']).default('generique'),
    publie: z.boolean().default(false),
    ordre: z.number().default(100),
  }),
});

export const collections = { projets };
