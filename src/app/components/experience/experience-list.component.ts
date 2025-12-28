import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceService } from '../../services/experience.service';
import { AdminModeService } from '../../services/admin-mode.service';
import { ExperienceFormComponent } from './experience-form.component';
import { Experience } from '../../models/experience.model';

@Component({
    selector: 'app-experience-list',
    standalone: true,
    imports: [CommonModule, ExperienceFormComponent],
    templateUrl: './experience-list.component.html',
    styleUrl: './experience-list.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceListComponent {
    // Modern inject() function instead of constructor injection
    private readonly experienceService = inject(ExperienceService);
    private readonly adminModeService = inject(AdminModeService);

    // Access service signals
    readonly experiences = this.experienceService.sortedExperiences;
    readonly experienceCount = this.experienceService.experienceCount;

    // Expose admin mode to template
    readonly isAdmin = this.adminModeService.isAdmin;

    // Local component state
    readonly showForm = signal(false);
    readonly editingExperience = signal<Experience | null>(null);

    openAddForm(): void {
        this.editingExperience.set(null);
        this.showForm.set(true);
    }

    openEditForm(experience: Experience): void {
        this.editingExperience.set(experience);
        this.showForm.set(true);
    }

    closeForm(): void {
        this.showForm.set(false);
        this.editingExperience.set(null);
    }

    deleteExperience(id: string): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) {
            this.experienceService.deleteExperience(id);
        }
    }

    formatDate(date: string | null): string {
        if (!date) return 'Présent';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
        return `${months[parseInt(month) - 1]} ${year}`;
    }
}
