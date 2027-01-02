# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Extrait les exigences clés d'un appel d'offres `.docx` : 9 champs principaux, composition de l'offre et nombre d'exemplaires, 6 familles de clauses éliminatoires triées en files A/B/C et couverture COV-01…COV-10.

![Carte dsh-tender-requirements](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### Premier prompt à essayer

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## Vue d'ensemble

`dsh-tender-requirements` est un plugin local en lecture seule pour DeepSeek Harness (DSH) destiné aux équipes d'appels d'offres. Basé sur `dsh-table-ingest`, il extrait échéances, garanties et composition du dossier en indiquant explicitement ce qui est trouvé ou manquant.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. Tester avec l'exemple inclus

Dans DeepSeek Harness :

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

Analyse `samples/quickstart/input/tender-sample.docx` et renvoie les 9 champs, la composition, les files A/B/C et la couverture COV-01…COV-10.

![Exemple rapide dsh-tender-requirements](docs/assets/quickstart.png)

## Capacités principales

- **9 champs clés** : Extrait dates et garanties avec statut explicite trouvé/manquant.
- **Composition et exemplaires** : Recense les pièces exigées et le nombre d'originaux/copies.
- **6 familles éliminatoires et files A/B/C** : Classe `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, `postAward` (`deliverable = (C.length === 0)`).
- **Couverture COV-01…COV-10** : Vérifie 10 thèmes standard de revue.

## Fonctionnement

Hors ligne et en lecture seule, appelle `dsh-table-ingest` pour analyser tableaux et paragraphes `.docx` et produire le rapport structuré.

![Flux dsh-tender-requirements](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `tender_requirements` | R0 (Lecture seule) | Analyse un `.docx` et renvoie champs clés, composition, files A/B/C et couverture COV |

Voir [docs/configuration.md](docs/configuration.md).

## Configuration

Configurez `timeoutMs` (défaut `120000` ms) dans `cordis.patch.yml`. Détails dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et restrictions connues

- **Lecture seule hors ligne** : Aucune écriture ni appel réseau.
- **Format** : Fichiers `.docx` natifs uniquement.
- **Aide à la revue** : La validation finale incombe à l'équipe de réponse.

## Compatibilité

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · Dépend de `dsh-table-ingest ^0.2.1`
<!-- /automd:compat -->

## Extensions et usage avancé

- Utilisez `mode: "requirements"` pour le triage complet ou `mode: "extract"` pour l'extraction brute.
- Combinez avec `dsh-tender-extract`, `dsh-tender-matrix` et `dsh-bid-qual-check`.

## FAQ

**Q : Pourquoi un champ affiche-t-il « non trouvé » plutôt que vide ?**
R : Pour éviter les omissions silencieuses et faciliter la vérification manuelle.

**Q : Que signifie `deliverable: false` ?**
R : La file C contient au moins une clause bloquante (`C.length > 0`).

**Q : Pourquoi `rules/tender-requirements.yaml` est-il vide ?**
R : La logique de base est intégrée dans l'analyseur déterministe ; le YAML sert d'emplacement d'extension.

## Écosystème et interopérabilité

- **Dépendance principale** : `dsh-table-ingest`.
- Catalogue complet : [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Sous licence [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
