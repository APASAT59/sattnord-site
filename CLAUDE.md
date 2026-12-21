# Site « Portefeuille de technologies » d'Alexis (SATT Nord)

Site statique qui présente les technologies proposées en licence, en codéveloppement ou en création de startup.
Alexis partage un lien par prospect et suit ce qui est lu : pages vues, temps de lecture, téléchargement de la fiche PDF, clic sur « Me contacter ».

## Pile technique
- Astro 7, sortie 100 % statique. Pas de serveur.
- Hébergement GitHub Pages : https://sattnord.github.io/ — dépôt `sattnord/sattnord.github.io` (organisation GitHub « sattnord », propriétaire APASAT59). `base: '/'`.
- Déploiement automatique à chaque push sur `main` (.github/workflows/deploy.yml). Source Pages : « GitHub Actions ».
- Toujours construire les liens internes avec `import.meta.env.BASE_URL` (permet de changer d'adresse sans casser les liens).

## Contenu
- Une technologie = un fichier Markdown dans `src/content/projets/` (schéma dans `src/content.config.ts`).
- Le nom du fichier donne l'adresse : `commando.md` → `/projets/commando/`.
- `publie: false` = brouillon, page non générée. `_exemple.md` est le modèle, jamais publié.
- Fiches PDF dans `public/fiches/`, référencées par `fiche_pdf`.
- Réglages généraux (titre, e-mail de contact, indexation) dans `src/site.config.ts`.
- Dépôt public : n'y mettre que des documents non confidentiels.

## Suivi des prospects
- Lien par prospect : `?p=<identifiant>` (ex. `?p=ford-motor`). L'identifiant reste dans l'URL et est recopié sur les liens internes ; rien n'est stocké sur l'appareil par notre script.
- `src/scripts/tracking.ts` émet : `page_vue`, `temps_lecture` (secondes onglet visible), `fiche_pdf_telechargee` (`data-track="pdf"`), `contact_clic` (`data-track="contact"`).
- Outil de statistiques pas encore branché : la fonction `track()` est le seul point à modifier. Clés publiques via variables GitHub Actions `PUBLIC_ANALYTICS_KEY` / `PUBLIC_ANALYTICS_HOST`.
- Suivi nominatif = données personnelles : prévoir une mention d'information RGPD (et le consentement si l'outil dépose des cookies) avant la mise en ligne auprès des prospects.

## Commandes
- `npm install`, `npm run dev`, `npm run build`, `npm run preview`.
