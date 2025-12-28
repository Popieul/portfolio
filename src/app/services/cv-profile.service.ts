import { Injectable, signal } from '@angular/core';
import { CvProfile } from '../models/cv-profile.model';

const STORAGE_KEY = 'portfolio_cv_profile';

@Injectable({
    providedIn: 'root'
})
export class CvProfileService {
    private readonly profileSignal = signal<CvProfile>(this.loadProfile());

    readonly profile = this.profileSignal.asReadonly();

    private loadProfile(): CvProfile {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return this.getDefaultProfile();
            }
        }
        return this.getDefaultProfile();
    }

    private getDefaultProfile(): CvProfile {
        return {
            firstName: 'Clément',
            lastName: 'Popieul',
            title: 'Développeur Full-Stack',
            photoUrl: '',
            email: 'clement.popieul@gmail.com',
            phone: '',
            address: '',
            city: '',
            postalCode: '',
            birthDate: '',
            nationality: '',
            drivingLicense: '',
            maritalStatus: '',
            linkedIn: 'www.linkedin.com/in/cpopieul',
            github: '',
            portfolio: '',
            summary: ''
        };
    }

    updateProfile(profile: CvProfile): void {
        this.profileSignal.set(profile);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    }

    resetProfile(): void {
        const defaultProfile = this.getDefaultProfile();
        this.updateProfile(defaultProfile);
    }
}
