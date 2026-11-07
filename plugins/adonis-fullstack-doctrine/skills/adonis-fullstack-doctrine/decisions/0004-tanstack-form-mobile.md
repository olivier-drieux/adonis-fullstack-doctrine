# 0004 — TanStack Form pour le mobile

- Date : 2026-11-07
- Source : arbitrage utilisateur
- Statut : acceptée

## Contexte

Le toolkit recommande TanStack Form côté mobile. Olau n'utilise aucune bibliothèque de formulaire : chaque écran gère `useState`, `errors`, `busy` et `operationId`. Le formulaire de point de visite atteint 1 707 lignes.

React Hook Form était recommandé par l'architecte pour sa maturité. L'utilisateur a retenu TanStack Form.

## Décision

- Mobile : TanStack Form via l'adaptateur `@scope/ui/form`.
- Web : Inertia `<Form>` pour les parcours standards, `useForm` pour les cas complexes.
- Validation : VineJS serveur, seule source. Aucun schéma Zod/Yup côté client.

## Conséquences

- Les écrans n'importent pas TanStack Form directement.
- Les erreurs serveur sont injectées dans les field meta.
- Les validateurs client qui dupliquent VineJS sont interdits.
- Un adaptateur unique garde une API stable même si TanStack Form évolue.
- La migration des formulaires Olau est progressive, écran par écran.
