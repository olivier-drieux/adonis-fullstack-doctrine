# 0002 — Monorepo apps/ + packages/

- Date : 2026-11-07
- Source : arbitrage utilisateur
- Statut : acceptée

## Contexte

Le toolkit garde un projet web seul plat et ne passe au monorepo qu'avec le mobile. Olau utilise un monorepo permanent avec six packages sous `packages/`.

Les deux approches ont un coût :

- le layout plat impose une restructuration dès que l'UI partagée ou le mobile arrive ;
- le layout Olau mélange applications et bibliothèques sous `packages/`.

## Décision

Monorepo permanent, avec :

```text
apps/api
apps/web
apps/mobile        (optionnel)
packages/ui
packages/shared-types
packages/api-client
```

pnpm partout, `nodeLinker: hoisted`, peers stricts, versions exactes, `verifyDepsBeforeRun: error`.

## Conséquences

- Un projet web seul porte déjà `packages/ui` et `shared-types` : c'est le prix de la cohérence.
- Le mobile reste optionnel : `apps/mobile` n'existe que pour le profil `web-mobile`.
- Le web garde son propre build Vite et compile vers `apps/api/public/assets`.
- Un seul lockfile, un seul `node_modules` aplati.
- Turborepo et Nx restent hors du périmètre par défaut.
