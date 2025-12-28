export interface Experience {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string | null; // null means "Présent"
    description: string;
    technologies: string[];
}
