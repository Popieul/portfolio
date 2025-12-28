import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
    title: string;
    description: string;
    technologies: string[];
    image: string;
    link?: string;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
    readonly projects = signal<Project[]>([
        {
            title: 'Application E-Commerce',
            description: 'Plateforme e-commerce complète avec gestion des produits, panier, paiement et administration.',
            technologies: ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe'],
            image: '◆'
        },
        {
            title: 'Dashboard Analytics',
            description: 'Dashboard temps réel pour visualiser et analyser des données avec graphiques interactifs.',
            technologies: ['Angular', 'Signals', 'D3.js', 'WebSocket', 'PostgreSQL'],
            image: '◈'
        },
        {
            title: 'Application Mobile Hybride',
            description: 'Application mobile cross-platform avec synchronisation offline et notifications push.',
            technologies: ['Angular', 'Ionic', 'Capacitor', 'Firebase'],
            image: '◉'
        }
    ]);
}
