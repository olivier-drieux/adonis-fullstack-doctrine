# Famille de doctrines

Trois systèmes coexistent. Chacun a une autorité limitée à son périmètre.

| Dépôt | Autorité | Portée |
| --- | --- | --- |
| [`ai-toolkit`](https://github.com/olivier-drieux/ai-toolkit) | Doctrine AdonisJS/Inertia/Mantine pour les projets Linkweb | Forgejo, Mantine, Gluestack, workflow Linkweb |
| `adonis-fullstack-doctrine` | Doctrine AdonisJS + Tamagui pour les projets personnels | Web et mobile, monorepo pnpm, six surfaces, apprentissage |
| Olau | Règles propres au produit Olau | Décisions métier, missions, recettes, historique |

## Règles de priorité

1. Une règle spécifique au projet prime sur la doctrine générique, à condition d'être datée et documentée.
2. Une exception de la doctrine ne vaut que pour le projet nommé.
3. Un nouveau projet suit la doctrine de son écosystème, pas les exceptions d'un projet existant.
4. Une règle de sécurité ne se contourne jamais sans décision explicite.

## Ce qui ne doit pas être dupliqué

- Les règles de sécurité communes (PII, tokens publics, logs, rétention) vivent dans `adonis-fullstack-doctrine` et sont citées, pas recopiées.
- Les règles Mantine/Gluestack restent dans `ai-toolkit` ; elles ne s'appliquent pas aux projets Tamagui.
- Les décisions métier d'Olau restent dans Olau ; elles n'entrent pas dans la doctrine générique.

## Mise à jour

Quand une doctrine change de propriétaire ou de périmètre, mettre à jour ce fichier dans le même commit que la décision. Ne pas laisser deux sources de vérité sans arbitrage daté.
