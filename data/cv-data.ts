import { CVData } from '@/interfaces/CVData';
import { personalInfo } from './personal-info';
import { experienceData } from './experience';
import { skillsData } from './skills';
import { educationData } from './education';
import { projectsData } from './projects';

export const cvData: CVData = {
  personalInfo,
  experience: experienceData,
  skills: skillsData,
  education: educationData,
  projects: projectsData,
  lastUpdated: new Date().toISOString(),
  version: '1.0.0'
};