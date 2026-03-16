'use client';

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  startDate: string;
  endDate?: string;
  status: 'completed' | 'in-progress' | 'planned' | 'archived';
  type: 'web-application' | 'mobile-app' | 'desktop-app' | 'library' | 'tool' | 'other';
  role: string;
  teamSize?: number;
  responsibilities: string[];
  achievements?: string[];
  challenges?: string[];
  links: {
    demo?: string;
    repository?: string;
    documentation?: string;
  };
  images?: string[];
  featured: boolean;
}

export interface LocalizedProject {
  vi: Project;
  en: Project;
}

export interface ProjectsData {
  projects: LocalizedProject[];
}