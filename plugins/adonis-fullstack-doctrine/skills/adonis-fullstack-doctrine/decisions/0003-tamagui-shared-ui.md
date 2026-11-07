# 0003 — Tamagui partagé, sans thème imposé

- Date : 2026-11-07
- Source : décision utilisateur « on reste sur Tamagui »
- Statut : acceptée

## Contexte

Le toolkit verrouille Mantine côté web et Gluestack + NativeWind côté mobile, et interdit de partager des composants UI entre les deux.

Olau a migré vers Tamagui 3 et partage `@olau/ui` entre web et natif. Cette approche supprime la raison technique de l'interdiction : Tamagui cible les deux runtimes.

## Décision

Tamagui 3 est l'unique bibliothèque de composants. `packages/ui` contient :

- les primitives ;
- les composants réellement partagés et feature-agnostic ;
- le provider, les tokens, les variantes et le motion.

Les applications importent uniquement depuis `@scope/ui`, jamais depuis `tamagui`.

La doctrine fournit le **mécanisme** de thème, pas les valeurs. Aucune palette, police ou identité n'est imposée.

## Conséquences

- Mantine, Gluestack, NativeWind, react-native-paper et shadcn sont interdits comme défaut.
- Une seule instance Tamagui vit dans `packages/ui`.
- Les composants métier restent dans l'application.
- CSS Modules uniquement en échappatoire web.
- Signal peut servir d'exemple de thème, sans être normatif.
