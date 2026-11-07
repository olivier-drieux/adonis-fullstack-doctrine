# 0008 — Transport, cache et façade du client mobile

- Date : 2026-11-07
- Source : test de la doctrine sur Olau
- Statut : acceptée

## Contexte

La règle `hb.api-client-single` disait qu'un seul client Tuyau et un seul `QueryClient` étaient autorisés. Le test sur Olau a montré qu'elle confondait trois niveaux :

- le transport HTTP (`createOlauClient` ou `createTuyau`) ;
- le cache (`QueryClient`) ;
- la façade typée (`createTuyauReactQueryClient`).

Olau a **un** transport, **un** cache, mais **cinq** façades. L'intention de la règle est respectée ; sa lettre ne l'est pas. Le risque réel est la duplication de la façade, pas une incohérence de cache.

## Décision

- `hb.api-client-single` reste un hard blocker, mais vise uniquement le transport et le cache.
- `ed.api-facade-single` est ajouté comme enforced default : une façade partagée via `useApi(client)` ou un contexte.
- Le doctor rend deux vérifications distinctes : `api.transport` et `api.facade`.
- Une façade par feature est un avertissement, pas un échec bloquant.

## Conséquences

- Olau est conforme au hard blocker (1 transport, 1 cache) et averti sur les 5 façades.
- Aucun changement de code n'est requis pour satisfaire la règle.
- Le template mobile partage un seul `QueryClient` et une seule façade.
- La référence `mobile.md#api-client` explique les trois niveaux.

## Vérification

- `evaluation.test.mjs` vérifie que les deux règles sont sélectionnées ensemble.
- `doctor.test.mjs` vérifie les cas 1 transport / 1 cache, 2 transports, plusieurs façades, et l'exclusion des tests.
