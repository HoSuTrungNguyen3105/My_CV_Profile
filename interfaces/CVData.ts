'use client';

import { LocalizedPersonalInfo } from './PersonalInfo';
import { ExperienceData } from './Experience';
import { SkillsData } from './Skills';
import { EducationData } from './Education';
import { ProjectsData } from './Projects';

export interface CVData {
  personalInfo: LocalizedPersonalInfo;
  experience: ExperienceData;
  skills: SkillsData;
  education: EducationData;
  projects: ProjectsData;
  lastUpdated: string;
  version: string;
}

export interface CVValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export type SupportedLocale = 'vi' | 'en';

export interface CVDataManager {
  getData(): CVData;
  getPersonalInfo(locale: SupportedLocale): LocalizedPersonalInfo[typeof locale];
  getExperience(locale: SupportedLocale): ExperienceData['experiences'][0][typeof locale][];
  getSkills(locale: SupportedLocale): SkillsData['categories'][0][typeof locale][];
  getEducation(locale: SupportedLocale): EducationData['education'][0][typeof locale][];
  getProjects(locale: SupportedLocale): ProjectsData['projects'][0][typeof locale][];
  validateData(): CVValidationResult;
}