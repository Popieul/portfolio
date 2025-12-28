import { Component, signal, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvProfile } from '../../models/cv-profile.model';
import { CvProfileService } from '../../services/cv-profile.service';

@Component({
    selector: 'app-cv-profile-editor',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './cv-profile-editor.component.html',
    styleUrl: './cv-profile-editor.component.css'
})
export class CvProfileEditorComponent {
    private readonly cvProfileService = inject(CvProfileService);

    readonly close = output<void>();

    // Copie locale pour l'édition
    readonly editedProfile = signal<CvProfile>({ ...this.cvProfileService.profile() });
    readonly photoPreview = signal<string>('');

    constructor() {
        // Initialiser la preview avec la photo existante
        const currentPhoto = this.cvProfileService.profile().photoUrl;
        if (currentPhoto) {
            this.photoPreview.set(currentPhoto);
        }
    }

    onPhotoSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            const file = input.files[0];

            // Vérifier que c'est une image
            if (!file.type.startsWith('image/')) {
                alert('Veuillez sélectionner une image');
                return;
            }

            // Vérifier la taille (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('L\'image ne doit pas dépasser 2MB');
                return;
            }

            // Lire et convertir en base64
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target?.result as string;
                this.photoPreview.set(base64);
                this.editedProfile.update(profile => ({
                    ...profile,
                    photoUrl: base64
                }));
            };
            reader.readAsDataURL(file);
        }
    }

    removePhoto(): void {
        this.photoPreview.set('');
        this.editedProfile.update(profile => ({
            ...profile,
            photoUrl: ''
        }));
    }

    onSubmit(): void {
        this.cvProfileService.updateProfile(this.editedProfile());
        this.close.emit();
    }

    onCancel(): void {
        this.close.emit();
    }
}
