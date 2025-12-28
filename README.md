# Portfolio Angular 19 - Développeur Full-Stack

Portfolio professionnel moderne développé avec **Angular 19**, **TypeScript 5.6**, et les dernières best practices.

## 🚀 Fonctionnalités

- ✨ **Design moderne** avec glassmorphism et animations fluides
- 🎯 **Angular 19** avec Signals, standalone components, et inject()
- 📝 **Gestion d'expériences** avec CRUD complet (Ajouter, Modifier, Supprimer)
- 💾 **Persistance locale** avec localStorage
- 📱 **Responsive** - fonctionne sur tous les appareils
- ⚡ **Performance optimale** avec OnPush change detection
- 🎨 **Thème dark** avec dégradés purple/blue

## 🛠️ Technologies Utilisées

- **Angular 19** - Framework frontend
- **TypeScript 5.6** - Langage typé
- **Signals** - Gestion d'état réactive
- **Reactive Forms** - Formulaires avec validation
- **CSS Custom Properties** - Design system
- **LocalStorage API** - Persistance des données

## 📋 Prérequis

- Node.js 18+ et npm
- Angular CLI (optionnel)

## 🔧 Installation

### Option 1: Avec PowerShell (Administrateur)

Si vous avez des problèmes d'exécution de scripts, ouvrez PowerShell en tant qu'administrateur et exécutez:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Puis installez les dépendances:

```bash
npm install
```

### Option 2: Avec Command Prompt (cmd)

Ouvrez Command Prompt et naviguez vers le dossier du projet:

```bash
cd C:\Users\Clement\.gemini\antigravity\scratch\portfolio-angular
npm install
```

## 🚀 Démarrage

Une fois les dépendances installées, démarrez le serveur de développement:

```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`

## 📁 Structure du Projet

```
portfolio-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero/              # Section d'accueil
│   │   │   ├── about/             # À propos
│   │   │   ├── skills/            # Compétences
│   │   │   ├── experience/        # Expériences (CRUD)
│   │   │   ├── projects/          # Projets
│   │   │   └── contact/           # Contact
│   │   ├── models/
│   │   │   └── experience.model.ts
│   │   ├── services/
│   │   │   └── experience.service.ts  # Service avec Signals
│   │   ├── app.component.ts
│   │   └── app.config.ts
│   ├── styles.css                 # Styles globaux
│   └── index.html
├── package.json
├── tsconfig.json
└── angular.json
```

## ✨ Fonctionnalités Angular 19

### Signals pour la Gestion d'État

```typescript
// Service avec Signals
private experiencesSignal = signal<Experience[]>([]);
readonly experiences = this.experiencesSignal.asReadonly();

// Computed signals
readonly sortedExperiences = computed(() => {
  return [...this.experiences()].sort(...);
});
```

### inject() Function

```typescript
// Injection moderne sans constructor
private readonly experienceService = inject(ExperienceService);
```

### Signal-based Inputs/Outputs

```typescript
// Inputs et Outputs modernes
readonly experience = input<Experience | null>(null);
readonly formSubmit = output<void>();
```

### Nouvelle Syntaxe de Contrôle de Flux

```html
<!-- @if au lieu de *ngIf -->
@if (showForm()) {
  <app-experience-form />
}

<!-- @for au lieu de *ngFor -->
@for (exp of experiences(); track exp.id) {
  <div>{{ exp.title }}</div>
}
```

## 🎨 Personnalisation

### 1. Informations Personnelles

Modifiez les fichiers suivants avec vos informations:

- `src/app/components/hero/hero.component.ts` - Nom et titre
- `src/app/components/about/about.component.ts` - Bio et highlights
- `src/app/components/skills/skills.component.ts` - Compétences
- `src/app/components/contact/contact.component.ts` - Email, LinkedIn, GitHub

### 2. Couleurs et Thème

Modifiez les variables CSS dans `src/styles.css`:

```css
:root {
  --color-primary: #8b5cf6;
  --color-secondary: #3b82f6;
  /* ... */
}
```

### 3. Projets

Modifiez `src/app/components/projects/projects.component.ts` pour ajouter vos projets.

## 📝 Utilisation du Système d'Expériences

1. **Ajouter une expérience**: Cliquez sur "Ajouter une Expérience"
2. **Modifier**: Cliquez sur l'icône ✏️ sur une expérience
3. **Supprimer**: Cliquez sur l'icône 🗑️ sur une expérience
4. **Persistance**: Les données sont automatiquement sauvegardées dans localStorage

## 🏗️ Build pour Production

```bash
npm run build
```

Les fichiers de production seront dans `dist/portfolio-angular/`

## 📚 Ressources

- [Documentation Angular 19](https://angular.dev)
- [Angular Signals](https://angular.dev/guide/signals)
- [Standalone Components](https://angular.dev/guide/components/importing)

## 🤝 Contribution

Ce portfolio est un template. Personnalisez-le selon vos besoins !

## 📄 Licence

MIT - Libre d'utilisation et de modification

---

**Développé avec ❤️ en Angular 19 • TypeScript • Signals**
