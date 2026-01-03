import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ExperienceService } from './experience.service';
import { CvProfileService } from './cv-profile.service';
import { SkillsService } from './skills.service';

@Injectable({
    providedIn: 'root'
})
export class PdfGeneratorService {
    private readonly http = inject(HttpClient);
    private readonly experienceService = inject(ExperienceService);
    private readonly cvProfileService = inject(CvProfileService);
    private readonly skillsService = inject(SkillsService);

    private readonly API_URL = 'http://localhost:8080/api/cv';

    generateCV(): void {
        const profile = this.cvProfileService.profile();
        const experiences = this.experienceService.sortedExperiences();
        const skills = this.skillsService.skills();

        const request = {
            profile: profile,
            experiences: experiences,
            skills: skills
        };

        this.http.post(`${this.API_URL}/generate`, request, {
            responseType: 'blob',
            observe: 'response'
        }).subscribe({
            next: (response) => {
                // Extract filename from Content-Disposition header
                const contentDisposition = response.headers.get('Content-Disposition');
                let filename = `CV_${profile.firstName}_${profile.lastName}.pdf`;

                if (contentDisposition) {
                    const matches = /filename="([^"]+)"/.exec(contentDisposition);
                    if (matches && matches[1]) {
                        filename = matches[1];
                    }
                }

                // Download the PDF
                const blob = response.body;
                if (blob) {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    window.URL.revokeObjectURL(url);
                }
            },
            error: (error) => {
                console.error('Error generating PDF:', error);
                alert('Erreur lors de la génération du PDF. Assurez-vous que le backend est démarré (port 8080).');
            }
        });
    }
}
