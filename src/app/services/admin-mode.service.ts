import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AdminModeService {
    // Signal pour l'état admin (privé)
    private readonly isAdminSignal = signal(false);

    // Signal public en lecture seule
    readonly isAdmin = this.isAdminSignal.asReadonly();

    constructor() {
        // Écouter la combinaison de touches Ctrl+Shift+A
        this.initKeyboardListener();
    }

    private initKeyboardListener(): void {
        if (typeof window !== 'undefined') {
            window.addEventListener('keydown', (event: KeyboardEvent) => {
                // Combinaison : Ctrl + Shift + A
                if (event.ctrlKey && event.shiftKey && event.key === 'A') {
                    event.preventDefault();
                    this.promptPassword();
                }
            });
        }
    }

    async promptPassword(): Promise<void> {
        // Si déjà admin, désactiver
        if (this.isAdminSignal()) {
            this.logout();
            return;
        }

        // Demander le mot de passe
        const password = prompt('🔐 Mode Admin\n\nEntrez le mot de passe :');

        if (password) {
            const isValid = this.verifyPassword(password);

            if (isValid) {
                this.isAdminSignal.set(true);
                alert('✅ Mode Admin Activé');
            } else {
                alert('❌ Mot de passe incorrect');
            }
        }
    }

    private verifyPassword(password: string): boolean {
        // ⚠️ CHANGEZ CE MOT DE PASSE !
        const ADMIN_PASSWORD = 'admin123';

        return password === ADMIN_PASSWORD;
    }

    logout(): void {
        this.isAdminSignal.set(false);
        alert('🔒 Mode Admin Désactivé');
    }
}
