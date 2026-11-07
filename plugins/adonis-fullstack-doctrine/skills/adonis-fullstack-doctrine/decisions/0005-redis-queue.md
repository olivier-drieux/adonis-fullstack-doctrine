# 0005 — Queue Redis uniquement

- Date : 2026-11-07
- Source : arbitrage utilisateur
- Statut : acceptée

## Contexte

Le toolkit autorise Redis ou le driver database d'AdonisJS. Olau utilise le driver database, sans Redis.

L'architecte recommandait database par défaut et Redis en option. L'utilisateur a retenu Redis uniquement.

## Décision

`@adonisjs/queue` avec le driver Redis en développement, test d'intégration et production. `sync` est réservé aux tests unitaires.

## Conséquences

- Redis devient une dépendance d'infrastructure obligatoire.
- Compose fournit Redis avec `appendonly yes` et `maxmemory-policy noeviction`.
- Un health check Redis fait partie du gate générique.
- Les payloads ne contiennent que des identifiants, jamais de données personnelles.
- Olau n'est pas conforme sur ce point : exception historique documentée, pas modèle à copier.
- Une migration d'Olau vers Redis serait un chantier séparé.
