import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminModeService } from '../../services/admin-mode.service';
import { CvProfileService } from '../../services/cv-profile.service';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.css'
})
export class HeroComponent {
    private readonly adminModeService = inject(AdminModeService);
    private readonly cvProfileService = inject(CvProfileService);

    // Signal-based reactive properties
    readonly name = signal('Clement Popieul');
    readonly title = signal('Développeur Full-Stack');
    readonly subtitle = signal('Angular • TypeScript • Java • SpringBoot');
    readonly profilePhoto = this.cvProfileService.profile;

    // Quadruple-tap detection for mobile admin activation
    private tapCount = 0;
    private tapTimer: any;

    scrollToSection(sectionId: string): void {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
    }

    onTitleTap(): void {
        this.tapCount++;

        // Reset timer
        clearTimeout(this.tapTimer);

        // Check for quadruple-tap
        if (this.tapCount === 4) {
            this.adminModeService.promptPassword();
            this.tapCount = 0;
        } else {
            // Reset count after 500ms if not completed
            this.tapTimer = setTimeout(() => {
                this.tapCount = 0;
            }, 500);
        }
    }
}
