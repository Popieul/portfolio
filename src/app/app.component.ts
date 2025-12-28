import { Component, inject, signal, HostListener } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceListComponent } from './components/experience/experience-list.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { CvProfileEditorComponent } from './components/cv-profile-editor/cv-profile-editor.component';
import { AdminModeService } from './services/admin-mode.service';
import { PdfGeneratorService } from './services/pdf-generator.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        HeroComponent,
        AboutComponent,
        SkillsComponent,
        ExperienceListComponent,
        ProjectsComponent,
        ContactComponent,
        CvProfileEditorComponent
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
    title = 'Portfolio - Développeur Full-Stack';

    private readonly adminModeService = inject(AdminModeService);
    private readonly pdfGeneratorService = inject(PdfGeneratorService);

    readonly isAdmin = this.adminModeService.isAdmin;
    readonly showProfileEditor = signal(false);
    readonly scrollProgress = signal(0);
    readonly showBackToTop = signal(false);

    @HostListener('window:scroll', ['$event'])
    onScroll(): void {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        this.scrollProgress.set(scrolled);
        this.showBackToTop.set(winScroll > 300);
    }

    generatePDF(): void {
        this.pdfGeneratorService.generateCV();
    }

    openProfileEditor(): void {
        this.showProfileEditor.set(true);
    }

    closeProfileEditor(): void {
        this.showProfileEditor.set(false);
    }

    scrollToTop(): void {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
