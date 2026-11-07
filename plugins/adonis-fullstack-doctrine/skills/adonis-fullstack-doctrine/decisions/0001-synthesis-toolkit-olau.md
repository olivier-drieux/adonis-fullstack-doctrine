# 0001 — Synthèse du toolkit et d'Olau

- Date : 2026-11-07
- Source : décisions utilisateur pendant le cadrage
- Statut : acceptée

## Contexte

Deux dépôts existent :

- `ai-toolkit` contient une doctrine AdonisJS mature : manifeste, resolver, références paresseuses, tests de contrat, revues.
- Olau contient une stack réelle plus avancée : Tamagui partagé, monorepo pnpm, web séparé, auth mobile, Sentry, Docker.

Les deux divergent sur des points structurants : Mantine/Gluestack contre Tamagui, UI partagée interdite contre UI partagée, monorepo conditionnel contre monorepo permanent, npm contre pnpm.

## Décision

Créer un dépôt séparé, `adonis-fullstack-doctrine`, qui reprend les **idées** du moteur du toolkit mais réécrit le code, et qui adopte la **stack** d'Olau.

Le moteur est réécrit from scratch pour rester simple, lisible et sans dépendance externe.

## Conséquences

- Le toolkit reste intact pour les projets Linkweb.
- La doctrine ne dépend ni d'Olau ni du toolkit.
- Les règles Mantine, Gluestack, NativeWind et « pas d'UI partagée » sont abandonnées.
- Les règles de sécurité et de méthode du toolkit sont conservées.
- Olau devient une référence historique, pas un projet conforme à 100 %.
