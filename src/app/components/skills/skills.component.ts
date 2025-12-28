import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

type SkillLevel = 'Initié' | 'Intermédiaire' | 'Confirmé' | 'Confirmé +' | 'Avancé';

interface Skill {
    name: string;
    category: 'frontend' | 'backend' | 'tools';
    level: SkillLevel;
}

// Mapping automatique niveau -> pourcentage
const LEVEL_PROGRESS: Record<SkillLevel, number> = {
    'Initié': 45,
    'Intermédiaire': 60,
    'Confirmé': 70,
    'Confirmé +': 80,
    'Avancé': 90
};

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
    readonly skills = signal<Skill[]>([
        // Frontend
        { name: 'Angular', level: 'Intermédiaire', category: 'frontend' },
        { name: 'TypeScript', level: 'Intermédiaire', category: 'frontend' },
        { name: 'HTML/CSS', level: 'Avancé', category: 'frontend' },
        { name: 'RxJS', level: 'Intermédiaire', category: 'frontend' },

        // Backend
        { name: 'Java', level: 'Avancé', category: 'backend' },
        { name: 'Spring Boot', level: 'Avancé', category: 'backend' },
        { name: 'PostgreSQL', level: 'Avancé', category: 'backend' },
        { name: 'Oracle', level: 'Avancé', category: 'backend' },
        { name: 'REST API', level: 'Avancé', category: 'backend' },
        { name: 'SOAP API', level: 'Avancé', category: 'backend' },

        // Outils & DevOps
        { name: 'Git', level: 'Avancé', category: 'tools' },
        { name: 'Docker', level: 'Confirmé', category: 'tools' },
        { name: 'CI/CD', level: 'Confirmé +', category: 'tools' },
        { name: 'Jenkins', level: 'Confirmé +', category: 'tools' },
        { name: 'Maven', level: 'Confirmé', category: 'tools' }
    ]);

    // Computed signals pour filtrer par catégorie
    readonly frontendSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'frontend')
    );

    readonly backendSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'backend')
    );

    readonly toolsSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'tools')
    );

    // Méthode pour obtenir le pourcentage depuis le niveau
    getProgress(level: SkillLevel): number {
        return LEVEL_PROGRESS[level];
    }
}
