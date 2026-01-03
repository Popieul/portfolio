export type SkillLevel = 'Initié' | 'Intermédiaire' | 'Confirmé' | 'Confirmé +' | 'Avancé';

export type SkillCategory = 'frontend' | 'backend' | 'tools';

export interface Skill {
    id: string;
    name: string;
    category: SkillCategory;
    level: SkillLevel;
}
