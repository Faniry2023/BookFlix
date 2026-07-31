# BookFlix

BookFlix est une application web Angular 20 dédiée à la consultation et à la gestion de livres, auteurs, catégories, types, abonnements et contacts. Le projet utilise Angular Material, RxJS, NgRx Signals et plusieurs services pour l’intégration avec une API backend.

## Prérequis

Avant de lancer le projet, assurez-vous d’avoir installé :

- Node.js 20.x ou 22.x
- npm 10+
- Git
- Un navigateur moderne
- Optionnel : Google Chrome ou Chromium pour exécuter les tests Karma

### Installation de Node.js

Si Node.js n’est pas installé :

- Télécharger la dernière version LTS sur https://nodejs.org/
- Vérifier l’installation avec :

```bash
node -v
npm -v
```

## Installation de l’outil Angular CLI

Si Angular CLI n’est pas déjà installé globalement :

```bash
npm install -g @angular/cli@20
```

## Installation du projet

Depuis la racine du projet :

```bash
cd BookFlix
npm install
```

Cette commande installe toutes les dépendances définies dans le fichier package.json.

## Lancer l’application en mode développement

```bash
npm start
```

Ou, si vous préférez utiliser Angular CLI directement :

```bash
ng serve
```

L’application sera disponible à l’adresse :

```text
http://localhost:4200/
```

L’interface se recharge automatiquement lors des modifications du code.

## Construire l’application pour la production

```bash
npm run build
```

Le build sera généré dans le dossier dist/.

## Exécuter les tests

```bash
npm test
```

Les tests sont exécutés avec Karma et Jasmine. Si Chrome n’est pas détecté, il faudra installer Google Chrome ou Chromium et vérifier que l’environnement le trouve correctement.

## Structure du projet

Voici la structure principale du projet :

- src/app/components : composants UI (header, footer, bannière, livres, auteurs, catégories, etc.)
- src/app/pages : pages principales de l’application (accueil, détails du livre, liste des livres, connexion, inscription, abonnement, dashboard)
- src/app/services : services pour les appels API et les interactions métiers
- src/app/models : modèles TypeScript
- src/app/store : gestion d’état local
- src/custom-theme.scss : thème Material personnalisé

## API backend et configuration

Le frontend utilise une API backend accessible à l’URL suivante dans le code :

```text
https://localhost:7085/
```

Si votre collègue travaille avec un autre backend, il faudra adapter les URLs de base dans les fichiers de services situés dans le dossier :

- src/app/services/

Sans backend disponible, certaines fonctionnalités dépendantes de l’API ne fonctionneront pas correctement.

## Dépannage courant

### 1. La commande ng n’est pas reconnue

```bash
npm install -g @angular/cli@20
```

### 2. Erreur de dépendances ou modules manquants

Supprimer les dépendances installées puis réinstaller :

```bash
rm -rf node_modules package-lock.json
npm install
```

Sur Windows PowerShell, vous pouvez utiliser :

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

### 3. Le site ne s’affiche pas

Vérifier que :

- le serveur est bien lancé avec npm start
- l’URL est correcte : http://localhost:4200/
- le backend est accessible si l’application dépend de données API

## Résumé rapide pour un collègue

```bash
git clone <url-du-repo>
cd BookFlix
npm install
npm start
```

Ensuite ouvrir : http://localhost:4200/
