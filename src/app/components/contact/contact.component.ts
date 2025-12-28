import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
    readonly email = signal('clement.popieul@gmail.com');
    readonly linkedin = signal('www.linkedin.com/in/cpopieul');
    //readonly github = signal('https://github.com/votre-username');
    readonly currentYear = signal(new Date().getFullYear());

    readonly contactMethods = signal([
        { icon: '✉', label: 'Email', value: 'clement.popieul@gmail.com', link: 'mailto:clement.popieul@gmail.com' },
        { icon: '⬢', label: 'LinkedIn', value: 'linkedin.com/in/cpopieul', link: 'https://www.linkedin.com/in/cpopieul' },
        // Pas de Git pour l'instant { icon: '💻', label: 'GitHub', value: 'github.com/votre-username', link: 'https://github.com/votre-username' }
    ]);
}
