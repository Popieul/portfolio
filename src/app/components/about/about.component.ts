import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  readonly bio = signal(`Développeur Back-End Java/Spring confirmé, avec des compétences Full-Stack sur Angular/TypeScript, je conçois et développe des API et fonctionnalités orientées produit dans des architectures modernes.
Avec plus de 7 ans d’expérience, je maîtrise l’écosystème Java/Spring Boot, la création et l’intégration d’API REST/SOAP, PostgreSQL, les tests automatisés et les pipelines CI/CD.
J’interviens également côté front sur Angular/TypeScript lorsque nécessaire : intégration de vues, gestion d’état, appels API, composants réutilisables… toujours avec un souci de clarté et de maintenabilité, même si mon expertise première reste le backend.
J’ai évolué dans des contextes variés (refontes, migrations, build de nouvelles fonctionnalités) et je m’attache à livrer un code propre, documenté et fiable.
Aujourd’hui, je recherche un client final où je pourrai contribuer sur la durée à un produit, en privilégiant le Build, l’amélioration continue et les bonnes pratiques d’ingénierie.`);

  readonly highlights = signal([
    { icon: '◆', title: 'Code Qualité', description: 'Architecture propre et maintenable' },
    { icon: '⟡', title: 'Performance', description: 'Applications rapides et optimisées' },
    { icon: '▲', title: 'Innovation', description: 'Technologies modernes et best practices' },
    { icon: '◉', title: 'Collaboration', description: 'Travail d\'équipe et communication' }
  ]);
}
