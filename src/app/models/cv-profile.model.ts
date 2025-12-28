export interface CvProfile {
    // Informations personnelles
    firstName: string;
    lastName: string;
    title: string; // Titre professionnel
    photoUrl: string; // Photo de profil (base64 ou URL)

    // Contact
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;

    // Informations complémentaires
    birthDate: string; // Format: YYYY-MM-DD
    nationality: string;
    drivingLicense: string; // Ex: "Permis B", "Permis B + Véhiculé(e)"
    maritalStatus: string; // Ex: "Célibataire", "Marié(e)", "Pacsé(e)"

    // Liens professionnels
    linkedIn: string;
    github: string;
    portfolio: string;

    // Présentation
    summary: string; // Résumé professionnel / Objectif
}
