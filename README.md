# adonis-fullstack-doctrine

Doctrine exécutable pour reproduire une architecture **AdonisJS 7 + Inertia 3 + React 19 + Tamagui**, avec application **Expo/React Native** optionnelle.

Ce dépôt est né d'une comparaison entre deux projets :

- [`ai-toolkit`](https://github.com/olivier-drieux/ai-toolkit), qui contient un moteur de doctrine mature mais verrouille Mantine et Gluestack ;
- **Olau**, qui a une stack plus avancée (Tamagui partagé, monorepo pnpm, web séparé, auth mobile) mais pas de moteur de règles exécutable.

La doctrine prend le **moteur** du premier et la **stack** du second.

## Ce que la doctrine verrouille

| Domaine | Choix |
| --- | --- |
| Serveur | AdonisJS 7, Lucid, VineJS, MariaDB |
| Web | Inertia 3, React 19, Vite 8, Tamagui 3 |
| Mobile | Expo, React Native, Expo Router, SecureStore, TanStack Query, TanStack Form |
| UI | Tamagui partagé via `packages/ui`, un seul exemplaire, aucun thème imposé |
| Workspace | pnpm, monorepo permanent, `apps/` + `packages/` |
| Web build | `apps/web` compile vers `apps/api/public/assets`, un seul déploiement |
| API | six surfaces explicites, client Tuyau unique, QueryClient unique |
| Auth | sessions web + tokens mobile, 30 jours d'inactivité, révocation, mode partagé |
| Queue | Redis uniquement, `sync` réservé aux tests |
| Tests | SQLite rapide + MariaDB isolée + gate générique |
| Exploitation | Sentry, Compose, Caddy, sauvegardes MariaDB, logs redacted |
| Apprentissage | correction → leçon/décision → règle → test → PR |

## Profils

| Profil | Usage |
| --- | --- |
| `web` | AdonisJS + Inertia + Tamagui web, sans mobile |
| `web-mobile` | web + Expo/React Native + UI partagée + auth mobile |
| `api-only` | API JSON, sans Inertia ni Tamagui |

Le mobile n'est jamais imposé : `apps/mobile` n'existe que pour `web-mobile`.

## Comparaison

| Sujet | `ai-toolkit` | Olau | Cette doctrine |
| --- | --- | --- | --- |
| UI web | Mantine + CSS Modules | Tamagui | Tamagui |
| UI mobile | Gluestack + NativeWind | Tamagui | Tamagui |
| UI partagée | interdite | `@olau/ui` | `packages/ui` |
| Layout | `apps/api` + `apps/mobile` | `packages/*` | `apps/` + `packages/` |
| Monorepo | conditionnel | permanent | permanent |
| Gestionnaire | npm par défaut | pnpm | pnpm |
| Web | dans l'API | app séparée | app séparée |
| Formulaires web | Inertia | mixte | Inertia |
| Formulaires mobile | TanStack Form | fait maison | TanStack Form |
| Queue | Redis ou database | database | Redis |
| Tests DB | SQLite + MariaDB | MariaDB | SQLite + MariaDB |
| Méthode | moteur fail-closed | DEC + leçons | moteur + DEC + leçons |

La répartition des doctrines entre `ai-toolkit`, ce dépôt et Olau est décrite dans [DOCTRINES.md](DOCTRINES.md).

## Installation

### Claude Code

```text
/plugin marketplace add https://github.com/olivier-drieux/adonis-fullstack-doctrine.git
/plugin install adonis-fullstack-doctrine@adonis-fullstack-doctrine
```

### Codex

```bash
codex plugin marketplace add https://github.com/olivier-drieux/adonis-fullstack-doctrine.git
```

Puis `/plugins`, sélectionner `adonis-fullstack-doctrine` et installer.

### OpenCode / T3 Code

OpenCode ne scanne pas le cache des plugins Claude Code. Exposer le skill dans son dossier global :

```bash
mkdir -p ~/.config/opencode/skills
ln -sfn /chemin/vers/adonis-fullstack-doctrine/plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine \
  ~/.config/opencode/skills/adonis-fullstack-doctrine
```

Ou déclarer le dossier source dans `~/.config/opencode/opencode.json` :

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "/chemin/vers/adonis-fullstack-doctrine/plugins/adonis-fullstack-doctrine/skills"
  ]
}
```

Le skill apparaît ensuite dans une nouvelle session T3 Code. La session en cours ne recharge pas sa liste de skills à chaud.

### Utilisation directe

Le skill est un dossier autonome :

```text
plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine/
```

Il peut être copié ou lié dans un projet, puis chargé par l'agent.

## Usage

Lister les tranches :

```bash
node plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine/scripts/resolve-doctrine.mjs --list-slices
```

Résoudre une tâche :

```bash
node plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine/scripts/resolve-doctrine.mjs \
  --profile web \
  --surface web \
  --slice setup \
  --slice form-web \
  --format markdown
```

Lire une référence à la demande :

```bash
node plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine/scripts/read-reference.mjs forms.md#mobile
```

Vérifier la doctrine :

```bash
pnpm check
```

Ce gate exécute les tests de doctrine, du doctor et des scénarios, l'index, les liens locaux, les versions et les templates.

## Outils

### Doctor

Audit d'un projet contre la doctrine :

```bash
node plugins/adonis-fullstack-doctrine/skills/adonis-fullstack-doctrine/scripts/doctor.mjs \
  --path /chemin/du/projet \
  --profile web-mobile \
  --format markdown
```

Le doctor sort un rapport par `rule id` : conformes, avertissements, échecs, exceptions. Un écart accepté se déclare dans `.doctrine-exceptions.json` à la racine du projet.

### Templates

```text
templates/web/          AdonisJS + Inertia + Tamagui web
templates/web-mobile/   le template web + Expo/React Native
templates/ops/          checklist pré-pilote
```

Les templates sont des squelettes de fichiers clés, pas des applications complètes. `pnpm templates:check` vérifie qu'ils passent le doctor.

### Hook pre-push

```bash
pnpm hooks:install
```

Configure `core.hooksPath=.githooks` ; le pre-push exécute `pnpm check`.

## Apprentissage

Quand une correction change une règle, contredit une règle existante ou révèle une erreur répétée :

1. l'agent qualifie : correctif local, leçon ou décision ;
2. il cherche une entrée existante ;
3. il rédige contexte, correction, règle, vérification ;
4. il met à jour le manifeste et l'index si nécessaire ;
5. il exécute les tests ;
6. il prépare une branche `doctrine/<slug>` et une PR.

L'agent **propose**, il ne pousse jamais sans accord. La commande `/doctrine-learn` déclenche la procédure.

## Structure

```text
.
├── .claude-plugin/marketplace.json
├── .githooks/pre-push
├── DOCTRINES.md
├── templates/
│   ├── web/
│   ├── web-mobile/
│   └── ops/PILOT-READINESS.md
├── scripts/
│   ├── template-check.mjs
│   └── install-hooks.mjs
├── plugins/adonis-fullstack-doctrine/
│   ├── .claude-plugin/plugin.json
│   ├── .codex-plugin/plugin.json
│   ├── commands/doctrine-learn.md
│   ├── agents/
│   │   ├── doctrine-reviewer.md
│   │   └── data-protection-reviewer.md
│   └── skills/adonis-fullstack-doctrine/
│       ├── SKILL.md
│       ├── rules/manifest.json
│       ├── rules/manifest-index.json
│       ├── scripts/
│       │   ├── doctor.mjs
│       │   ├── resolve-doctrine.mjs
│       │   ├── read-reference.mjs
│       │   └── *.test.mjs
│       ├── references/
│       ├── decisions/
│       ├── lessons/
│       ├── exceptions.md
│       ├── EVALUATION.md
│       ├── REVIEWING.md
│       └── MAINTENANCE.md
├── AGENTS.md
├── CHANGELOG.md
└── package.json
```

## Relation avec Olau

Olau est une **référence**, pas un projet conforme à 100 %. Quatre écarts sont assumés :

- layout `packages/*` au lieu de `apps/` + `packages/` ;
- queue database au lieu de Redis ;
- `@olau/ui` qui mélange primitives et composants métier ;
- formulaires mobiles faits maison.

Ces écarts sont documentés dans les décisions. La doctrine vise les nouveaux projets ; Olau peut adopter progressivement, sans être réécrit.

## Limites

- Les versions sont des planchers, pas des versions épinglées. La combinaison doit être revalidée à l'installation.
- La doctrine ne fixe ni base légale ni durée de conservation.
- Les exemples de code sont des squelettes à vérifier contre les types installés.
- Le mobile est optionnel et ne doit pas être ajouté par défaut.

## Licence

MIT.
