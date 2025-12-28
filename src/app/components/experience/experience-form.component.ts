import { Component, input, output, inject, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ExperienceService } from '../../services/experience.service';
import { Experience } from '../../models/experience.model';

@Component({
    selector: 'app-experience-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './experience-form.component.html',
    styleUrl: './experience-form.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceFormComponent {
    // Modern signal-based inputs (Angular 19)
    readonly experience = input<Experience | null>(null);

    // Modern signal-based outputs (Angular 19)
    readonly formSubmit = output<void>();
    readonly formCancel = output<void>();

    // Inject dependencies
    private readonly fb = inject(FormBuilder);
    private readonly experienceService = inject(ExperienceService);

    // Form state
    readonly form: FormGroup;
    readonly isSubmitting = signal(false);

    constructor() {
        // Initialize form with validators
        this.form = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3)]],
            company: ['', [Validators.required, Validators.minLength(2)]],
            location: ['', [Validators.required]],
            startDate: ['', [Validators.required]],
            endDate: [''],
            description: ['', [Validators.required, Validators.minLength(10)]],
            technologies: ['']
        });

        // Effect to populate form when editing
        effect(() => {
            const exp = this.experience();
            if (exp) {
                this.form.patchValue({
                    title: exp.title,
                    company: exp.company,
                    location: exp.location,
                    startDate: exp.startDate,
                    endDate: exp.endDate || '',
                    description: exp.description,
                    technologies: exp.technologies.join(', ')
                });
            }
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting.set(true);

        const formValue = this.form.value;
        const experienceData = {
            title: formValue.title.trim(),
            company: formValue.company.trim(),
            location: formValue.location.trim(),
            startDate: formValue.startDate,
            endDate: formValue.endDate || null,
            description: formValue.description.trim(),
            technologies: formValue.technologies
                .split(',')
                .map((t: string) => t.trim())
                .filter((t: string) => t.length > 0)
        };

        const currentExp = this.experience();
        if (currentExp) {
            // Update existing
            this.experienceService.updateExperience(currentExp.id, experienceData);
        } else {
            // Add new
            this.experienceService.addExperience(experienceData);
        }

        this.isSubmitting.set(false);
        this.formSubmit.emit();
    }

    onCancel(): void {
        this.formCancel.emit();
    }

    getErrorMessage(fieldName: string): string {
        const control = this.form.get(fieldName);
        if (!control || !control.touched || !control.errors) {
            return '';
        }

        if (control.errors['required']) {
            return 'Ce champ est requis';
        }
        if (control.errors['minlength']) {
            const minLength = control.errors['minlength'].requiredLength;
            return `Minimum ${minLength} caractères requis`;
        }
        return '';
    }
}
