'use client';

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string; // undefined means current position
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
  type: 'internship' | 'full-time' | 'part-time' | 'contract' | 'freelance';
}

export interface LocalizedExperience {
  vi: Experience;
  en: Experience;
}

export interface ExperienceData {
  experiences: LocalizedExperience[];
}