import { Injectable, signal, computed, effect } from '@angular/core';
import { Skill, SkillLevel } from '../models/skill.model';

@Injectable({
    providedIn: 'root'
})
export class SkillsService {
    private readonly STORAGE_KEY = 'portfolio_skills';

    // Signal-based state management
    private skillsSignal = signal<Skill[]>(this.loadFromStorage());

    // Public readonly signal
    readonly skills = this.skillsSignal.asReadonly();

    // Computed signals by category
    readonly frontendSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'frontend')
    );

    readonly backendSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'backend')
    );

    readonly toolsSkills = computed(() =>
        this.skills().filter(skill => skill.category === 'tools')
    );

    constructor() {
        // Effect to automatically save to localStorage when skills change
        effect(() => {
            const skills = this.skills();
            this.saveToStorage(skills);
        });

        // Initialize with default data if empty
        if (this.skills().length === 0) {
            this.initializeDefaultData();
        }
    }

    addSkill(skill: Omit<Skill, 'id'>): void {
        const newSkill: Skill = {
            ...skill,
            id: this.generateId()
        };
        this.skillsSignal.update(skills => [...skills, newSkill]);
    }

    updateSkill(id: string, updates: Partial<Skill>): void {
        this.skillsSignal.update(skills =>
            skills.map(skill =>
                skill.id === id ? { ...skill, ...updates } : skill
            )
        );
    }

    deleteSkill(id: string): void {
        this.skillsSignal.update(skills =>
            skills.filter(skill => skill.id !== id)
        );
    }

    private generateId(): string {
        return `skill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    private loadFromStorage(): Skill[] {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading skills from storage:', error);
            return [];
        }
    }

    private saveToStorage(skills: Skill[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(skills));
        } catch (error) {
            console.error('Error saving skills to storage:', error);
        }
    }

    private initializeDefaultData(): void {
        const defaultSkills: Omit<Skill, 'id'>[] = [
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
        ];

        defaultSkills.forEach(skill => this.addSkill(skill));
    }
}
