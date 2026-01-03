import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillsService } from '../../services/skills.service';
import { AdminModeService } from '../../services/admin-mode.service';
import { SkillLevel, SkillCategory, Skill } from '../../models/skill.model';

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
    imports: [CommonModule, FormsModule],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
    private readonly skillsService = inject(SkillsService);
    readonly adminModeService = inject(AdminModeService);

    // Signals from service
    readonly frontendSkills = this.skillsService.frontendSkills;
    readonly backendSkills = this.skillsService.backendSkills;
    readonly toolsSkills = this.skillsService.toolsSkills;

    // Form state
    readonly isEditing = signal(false);
    readonly validationError = signal<string | null>(null);

    // Empty skill for the form
    readonly currentSkill = signal<Omit<Skill, 'id'>>({
        name: '',
        category: 'frontend',
        level: 'Initié'
    });

    // If editing an existing skill
    readonly editingId = signal<string | null>(null);

    // Dropdown options
    readonly categories: SkillCategory[] = ['frontend', 'backend', 'tools'];
    readonly levels: SkillLevel[] = ['Initié', 'Intermédiaire', 'Confirmé', 'Confirmé +', 'Avancé'];

    // Méthode pour obtenir le pourcentage depuis le niveau
    getProgress(level: SkillLevel): number {
        return LEVEL_PROGRESS[level];
    }

    // CRUD Actions
    startAdd(): void {
        this.resetForm();
        this.isEditing.set(true);
    }

    startEdit(skill: Skill): void {
        this.currentSkill.set({
            name: skill.name,
            category: skill.category,
            level: skill.level
        });
        this.editingId.set(skill.id);
        this.isEditing.set(true);
    }

    cancelEdit(): void {
        this.isEditing.set(false);
        this.resetForm();
    }

    saveSkill(): void {
        const skill = this.currentSkill();
        if (!skill.name.trim()) {
            this.validationError.set('Le nom est requis');
            return;
        }

        if (this.editingId()) {
            this.skillsService.updateSkill(this.editingId()!, skill);
        } else {
            this.skillsService.addSkill(skill);
        }

        this.cancelEdit();
    }

    deleteSkill(id: string): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette compétence ?')) {
            this.skillsService.deleteSkill(id);
        }
    }

    private resetForm(): void {
        this.currentSkill.set({
            name: '',
            category: 'frontend',
            level: 'Initié'
        });
        this.editingId.set(null);
        this.validationError.set(null);
    }
}
