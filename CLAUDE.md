# Site « Portefeuille de technologies » d'Alexis (SATT Nord)

Site statique qui présente les technologies SATT Nord proposées en licence, en codéveloppement ou en création de startup.
Alexis partage un lien par prospect et suit ce qui est lu : pages vues, temps de lecture, téléchargement de la fiche PDF, clics de contact.

## Dépôts et publication
- Site en ligne : https://sattnord.github.io/ — dépôt `sattnord/sattnord.github.io` (organisation GitHub « sattnord », propriétaire APASAT59).
- L'application Claude pour GitHub n'est pas installée sur l'organisation : Claude ne peut pas y pousser directement.
- Claude travaille dans la copie `APASAT59/sattnord-site` (fork), pousse sur `main` de la copie, puis ouvre une pull request
  vers `sattnord/sattnord.github.io` et la fusionne dans le navigateur intégré (compte APASAT59).
- Chaque fusion sur `main` de `sattnord/sattnord.github.io` redéploie le site (.github/workflows/deploy.yml, source Pages « GitHub Actions »).
- Avant de modifier, resynchroniser la copie : `git fetch upstream main` (remote `upstream` = sattnord/sattnord.github.io).

## Pile technique
- Astro 7, sortie 100 % statique. Police Archivo auto-hébergée (@fontsource-variable/archivo, axe de largeur utilisé pour les noms).
- Toujours construire les liens internes avec `import.meta.env.BASE_URL`.
- Design « fiche technique » : règles fines, tableaux de caractéristiques, un dessin au trait par technologie
  (src/components/Figure.astro, style figure de brevet). Couleurs dans src/styles/global.css. Pas de cartes ombrées.

## Contenu
- Une technologie = un fichier Markdown dans `src/content/projets/` (schéma dans `src/content.config.ts`, modèle `_exemple.md`).
- Le nom du fichier donne l'adresse : `commando.md` → `/projets/commando/`. `publie: false` = brouillon non généré.
- Fiches PDF dans `public/fiches/`, référencées par `fiche_pdf` ; sans fiche, la page propose « Demander la fiche technique ».
- Réglages généraux (contact, adresse, clé PostHog, indexation) dans `src/site.config.ts`.
- Dépôt public : uniquement des informations non confidentielles. Ne publier que des technologies dont le brevet est publié
  ou dont la diffusion a été validée par Alexis (risque de divulgation avant dépôt).
- Technologies publiées (déc. 2026) : COMMANDO, WAKE UP RADIO, CROSS, RESTO. Textes tirés de la base Notion Technologies
  et des fiches officielles, réécrits pour des prospects. RESTO n'a pas encore de fiche PDF.

## Suivi des prospects
- Lien par prospect : `?p=<identifiant>` (ex. `?p=ford-motor`), recopié sur les liens internes.
- `src/scripts/tracking.ts` : PostHog (UE), chargé seulement si `SITE.posthog.cle` est renseignée. Persistance en mémoire :
  aucun cookie ni stockage sur l'appareil. Le prospect est l'identifiant PostHog (bootstrap) et une propriété de chaque événement.
- Événements : `$pageview`, `temps_lecture` (secondes, envoyées à chaque sortie d'onglet : additionner),
  `fiche_pdf_telechargee` (`data-track="pdf"`), `contact_clic` (`data-track="contact"`, `data-intention` contact | fiche).
- La page /confidentialite/ adapte son texte selon que le suivi est actif ou non. À faire valider par la juriste / DPO SATT Nord.

## Commandes
- `npm install`, `npm run dev`, `npm run build`, `npm run preview`.
