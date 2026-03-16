'use client';

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'languages' | 'frameworks' | 'other';
  yearsOfExperience?: number;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface LocalizedSkill {
  vi: Skill;
  en: Skill;
}

export interface LocalizedSkillCategory {
  vi: SkillCategory;
  en: SkillCategory;
}

export interface SkillsData {
  categories: LocalizedSkillCategory[];
}