import { CVData, CVValidationResult } from '@/interfaces/CVData';
import { PersonalInfo } from '@/interfaces/PersonalInfo';
import { Experience } from '@/interfaces/Experience';
import { Education } from '@/interfaces/Education';
import { Project } from '@/interfaces/Projects';

export class CVValidator {
  static validatePersonalInfo(info: PersonalInfo): string[] {
    const errors: string[] = [];

    if (!info.name?.trim()) {
      errors.push('Name is required');
    }

    if (!info.title?.trim()) {
      errors.push('Title is required');
    }

    if (!info.location?.trim()) {
      errors.push('Location is required');
    }

    if (!info.email?.trim()) {
      errors.push('Email is required');
    } else if (!this.isValidEmail(info.email)) {
      errors.push('Email format is invalid');
    }

    if (!info.phone?.trim()) {
      errors.push('Phone is required');
    }

    if (info.website && !this.isValidUrl(info.website)) {
      errors.push('Website URL is invalid');
    }

    if (info.linkedin && !this.isValidUrl(info.linkedin)) {
      errors.push('LinkedIn URL is invalid');
    }

    if (info.github && !this.isValidUrl(info.github)) {
      errors.push('GitHub URL is invalid');
    }

    return errors;
  }

  static validateExperience(experience: Experience): string[] {
    const errors: string[] = [];

    if (!experience.company?.trim()) {
      errors.push('Company name is required');
    }

    if (!experience.position?.trim()) {
      errors.push('Position is required');
    }

    if (!experience.location?.trim()) {
      errors.push('Location is required');
    }

    if (!experience.startDate?.trim()) {
      errors.push('Start date is required');
    } else if (!this.isValidDateFormat(experience.startDate)) {
      errors.push('Start date format is invalid (expected: YYYY-MM)');
    }

    if (experience.endDate && !this.isValidDateFormat(experience.endDate)) {
      errors.push('End date format is invalid (expected: YYYY-MM)');
    }

    if (!experience.description?.trim()) {
      errors.push('Description is required');
    }

    if (!experience.responsibilities || experience.responsibilities.length === 0) {
      errors.push('At least one responsibility is required');
    }

    if (!experience.technologies || experience.technologies.length === 0) {
      errors.push('At least one technology is required');
    }

    if (!['internship', 'full-time', 'part-time', 'contract', 'freelance'].includes(experience.type)) {
      errors.push('Invalid experience type');
    }

    return errors;
  }

  static validateEducation(education: Education): string[] {
    const errors: string[] = [];

    if (!education.institution?.trim()) {
      errors.push('Institution name is required');
    }

    if (!education.degree?.trim()) {
      errors.push('Degree is required');
    }

    if (!education.major?.trim()) {
      errors.push('Major is required');
    }

    if (!education.location?.trim()) {
      errors.push('Location is required');
    }

    if (!education.startDate?.trim()) {
      errors.push('Start date is required');
    } else if (!this.isValidDateFormat(education.startDate)) {
      errors.push('Start date format is invalid (expected: YYYY-MM)');
    }

    if (education.endDate && !this.isValidDateFormat(education.endDate)) {
      errors.push('End date format is invalid (expected: YYYY-MM)');
    }

    if (!['completed', 'in-progress', 'expected'].includes(education.status)) {
      errors.push('Invalid education status');
    }

    return errors;
  }

  static validateProject(project: Project): string[] {
    const errors: string[] = [];

    if (!project.name?.trim()) {
      errors.push('Project name is required');
    }

    if (!project.description?.trim()) {
      errors.push('Project description is required');
    }

    if (!project.technologies || project.technologies.length === 0) {
      errors.push('At least one technology is required');
    }

    if (!project.startDate?.trim()) {
      errors.push('Start date is required');
    } else if (!this.isValidDateFormat(project.startDate)) {
      errors.push('Start date format is invalid (expected: YYYY-MM)');
    }

    if (project.endDate && !this.isValidDateFormat(project.endDate)) {
      errors.push('End date format is invalid (expected: YYYY-MM)');
    }

    if (!['completed', 'in-progress', 'planned', 'archived'].includes(project.status)) {
      errors.push('Invalid project status');
    }

    if (!['web-application', 'mobile-app', 'desktop-app', 'library', 'tool', 'other'].includes(project.type)) {
      errors.push('Invalid project type');
    }

    if (!project.role?.trim()) {
      errors.push('Role is required');
    }

    if (!project.responsibilities || project.responsibilities.length === 0) {
      errors.push('At least one responsibility is required');
    }

    if (project.links.demo && !this.isValidUrl(project.links.demo)) {
      errors.push('Demo URL is invalid');
    }

    if (project.links.repository && !this.isValidUrl(project.links.repository)) {
      errors.push('Repository URL is invalid');
    }

    if (project.links.documentation && !this.isValidUrl(project.links.documentation)) {
      errors.push('Documentation URL is invalid');
    }

    return errors;
  }

  static validateCVData(data: CVData): CVValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Validate personal info for both languages
    const personalInfoViErrors = this.validatePersonalInfo(data.personalInfo.vi);
    const personalInfoEnErrors = this.validatePersonalInfo(data.personalInfo.en);

    errors.push(...personalInfoViErrors.map(error => `Personal Info (VI): ${error}`));
    errors.push(...personalInfoEnErrors.map(error => `Personal Info (EN): ${error}`));

    // Validate experience data
    data.experience.experiences.forEach((exp, index) => {
      const expViErrors = this.validateExperience(exp.vi);
      const expEnErrors = this.validateExperience(exp.en);

      errors.push(...expViErrors.map(error => `Experience ${index + 1} (VI): ${error}`));
      errors.push(...expEnErrors.map(error => `Experience ${index + 1} (EN): ${error}`));
    });

    // Validate education data
    data.education.education.forEach((edu, index) => {
      const eduViErrors = this.validateEducation(edu.vi);
      const eduEnErrors = this.validateEducation(edu.en);

      errors.push(...eduViErrors.map(error => `Education ${index + 1} (VI): ${error}`));
      errors.push(...eduEnErrors.map(error => `Education ${index + 1} (EN): ${error}`));
    });

    // Validate projects data
    data.projects.projects.forEach((project, index) => {
      const projectViErrors = this.validateProject(project.vi);
      const projectEnErrors = this.validateProject(project.en);

      errors.push(...projectViErrors.map(error => `Project ${index + 1} (VI): ${error}`));
      errors.push(...projectEnErrors.map(error => `Project ${index + 1} (EN): ${error}`));
    });

    // Check for warnings
    if (data.experience.experiences.length === 0) {
      warnings.push('No experience data found');
    }

    if (data.education.education.length === 0) {
      warnings.push('No education data found');
    }

    if (data.projects.projects.length === 0) {
      warnings.push('No projects data found');
    }

    const featuredProjects = data.projects.projects.filter(p => p.vi.featured || p.en.featured);
    if (featuredProjects.length === 0) {
      warnings.push('No featured projects found');
    }

    if (featuredProjects.length > 3) {
      warnings.push('More than 3 featured projects may affect page performance');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private static isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  private static isValidDateFormat(date: string): boolean {
    const dateRegex = /^\d{4}-\d{2}$/;
    return dateRegex.test(date);
  }
}

// Export validation functions for individual use
export const validatePersonalInfo = CVValidator.validatePersonalInfo.bind(CVValidator);
export const validateExperience = CVValidator.validateExperience.bind(CVValidator);
export const validateEducation = CVValidator.validateEducation.bind(CVValidator);
export const validateProject = CVValidator.validateProject.bind(CVValidator);
export const validateCVData = CVValidator.validateCVData.bind(CVValidator);