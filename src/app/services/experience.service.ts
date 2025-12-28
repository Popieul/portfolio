import { Injectable, signal, computed, effect } from '@angular/core';
import { Experience } from '../models/experience.model';

@Injectable({
    providedIn: 'root'
})
export class ExperienceService {
    private readonly STORAGE_KEY = 'portfolio_experiences';

    // Signal-based state management (Angular 19)
    private experiencesSignal = signal<Experience[]>(this.loadFromStorage());

    // Public readonly signal for components to consume
    readonly experiences = this.experiencesSignal.asReadonly();

    // Computed signal for sorted experiences (most recent first)
    readonly sortedExperiences = computed(() => {
        return [...this.experiences()].sort((a, b) => {
            const dateA = a.endDate || '9999-12-31'; // Current jobs go first
            const dateB = b.endDate || '9999-12-31';
            return dateB.localeCompare(dateA);
        });
    });

    // Computed signal for experience count
    readonly experienceCount = computed(() => this.experiences().length);

    constructor() {
        // Effect to automatically save to localStorage when experiences change
        effect(() => {
            const experiences = this.experiences();
            this.saveToStorage(experiences);
        });

        // Initialize with sample data if empty
        if (this.experiences().length === 0) {
            this.initializeSampleData();
        }
    }

    // Add new experience
    addExperience(experience: Omit<Experience, 'id'>): void {
        const newExperience: Experience = {
            ...experience,
            id: this.generateId()
        };

        // Immutable update using signal.update()
        this.experiencesSignal.update(experiences => [...experiences, newExperience]);
    }

    // Update existing experience
    updateExperience(id: string, updates: Partial<Experience>): void {
        this.experiencesSignal.update(experiences =>
            experiences.map(exp =>
                exp.id === id ? { ...exp, ...updates } : exp
            )
        );
    }

    // Delete experience
    deleteExperience(id: string): void {
        this.experiencesSignal.update(experiences =>
            experiences.filter(exp => exp.id !== id)
        );
    }

    // Get single experience by ID
    getExperienceById(id: string): Experience | undefined {
        return this.experiences().find(exp => exp.id === id);
    }

    // Private helper methods
    private generateId(): string {
        return `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    private loadFromStorage(): Experience[] {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading experiences from storage:', error);
            return [];
        }
    }

    private saveToStorage(experiences: Experience[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(experiences));
        } catch (error) {
            console.error('Error saving experiences to storage:', error);
        }
    }

    private initializeSampleData(): void {
        const sampleExperiences: Omit<Experience, 'id'>[] = [
            {
                title: 'Développeur Full-Stack Senior',
                company: 'Tech Innovation Inc.',
                location: 'Paris, France',
                startDate: '2022-01',
                endDate: null,
                description: 'Développement d\'applications web modernes avec Angular et Node.js. Architecture de solutions scalables et maintenables.',
                technologies: ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'Docker']
            },
            {
                title: 'Développeur Full-Stack',
                company: 'Digital Solutions',
                location: 'Lyon, France',
                startDate: '2020-03',
                endDate: '2021-12',
                description: 'Création d\'applications web responsive et performantes. Collaboration avec les équipes UX/UI pour des interfaces utilisateur exceptionnelles.',
                technologies: ['Angular', 'TypeScript', 'Express', 'PostgreSQL', 'AWS']
            }
        ];

        sampleExperiences.forEach(exp => this.addExperience(exp));
    }
}
