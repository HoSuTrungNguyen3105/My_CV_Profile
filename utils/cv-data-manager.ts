import { CVData, CVDataManager, CVValidationResult, SupportedLocale } from '@/interfaces/CVData';
import { cvData } from '@/data/cv-data';

class CVDataManagerImpl implements CVDataManager {
  private data: CVData;

  constructor() {
    this.data = cvData;
  }

  getData(): CVData {
    return this.data;
  }

  getPersonalInfo(locale: SupportedLocale) {
    return this.data.personalInfo[locale];
  }

  getExperience(locale: SupportedLocale) {
    return this.data.experience.experiences.map(exp => exp[locale]);
  }

  getSkills(locale: SupportedLocale) {
    return this.data.skills.categories.map(category => category[locale]);
  }

  getEducation(locale: SupportedLocale) {
    return this.data.education.education.map(edu => edu[locale]);
  }

  getProjects(locale: SupportedLocale) {
    return this.data.projects.projects.map(project => project[locale]);
  }

  getFeaturedProjects(locale: SupportedLocale) {
    return this.getProjects(locale).filter(project => project.featured);
  }

  validateData(): CVValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Validate personal info
    const personalInfoVi = this.data.personalInfo.vi;
    const personalInfoEn = this.data.personalInfo.en;

    if (!personalInfoVi.name || !personalInfoEn.name) {
      errors.push('Personal info name is required for both languages');
    }

    if (!personalInfoVi.title || !personalInfoEn.title) {
      errors.push('Personal info title is required for both languages');
    }

    if (!personalInfoVi.email || !personalInfoEn.email) {
      errors.push('Personal info email is required for both languages');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (personalInfoVi.email && !emailRegex.test(personalInfoVi.email)) {
      errors.push('Vietnamese email format is invalid');
    }
    if (personalInfoEn.email && !emailRegex.test(personalInfoEn.email)) {
      errors.push('English email format is invalid');
    }

    // Validate experience data
    if (this.data.experience.experiences.length === 0) {
      warnings.push('No experience data found');
    }

    // Validate skills data
    if (this.data.skills.categories.length === 0) {
      warnings.push('No skills data found');
    }

    // Validate education data
    if (this.data.education.education.length === 0) {
      warnings.push('No education data found');
    }

    // Validate projects data
    if (this.data.projects.projects.length === 0) {
      warnings.push('No projects data found');
    }

    // Check for featured projects
    const featuredProjects = this.data.projects.projects.filter(
      project => project.vi.featured || project.en.featured
    );
    if (featuredProjects.length === 0) {
      warnings.push('No featured projects found');
    }

    // Validate dates format
    this.data.experience.experiences.forEach((exp, index) => {
      if (!this.isValidDateFormat(exp.vi.startDate)) {
        errors.push(`Experience ${index + 1} (VI): Invalid start date format`);
      }
      if (!this.isValidDateFormat(exp.en.startDate)) {
        errors.push(`Experience ${index + 1} (EN): Invalid start date format`);
      }
    });

    this.data.education.education.forEach((edu, index) => {
      if (!this.isValidDateFormat(edu.vi.startDate)) {
        errors.push(`Education ${index + 1} (VI): Invalid start date format`);
      }
      if (!this.isValidDateFormat(edu.en.startDate)) {
        errors.push(`Education ${index + 1} (EN): Invalid start date format`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  private isValidDateFormat(date: string): boolean {
    // Check for YYYY-MM format
    const dateRegex = /^\d{4}-\d{2}$/;
    return dateRegex.test(date);
  }

  // Utility methods for data manipulation
  updatePersonalInfo(locale: SupportedLocale, info: Partial<typeof this.data.personalInfo.vi>) {
    this.data.personalInfo[locale] = { ...this.data.personalInfo[locale], ...info };
    this.data.lastUpdated = new Date().toISOString();
  }

  addExperience(experience: typeof this.data.experience.experiences[0]) {
    this.data.experience.experiences.push(experience);
    this.data.lastUpdated = new Date().toISOString();
  }

  addProject(project: typeof this.data.projects.projects[0]) {
    this.data.projects.projects.push(project);
    this.data.lastUpdated = new Date().toISOString();
  }

  // Search and filter methods
  searchProjects(locale: SupportedLocale, query: string) {
    const projects = this.getProjects(locale);
    const lowercaseQuery = query.toLowerCase();
    
    return projects.filter(project => 
      project.name.toLowerCase().includes(lowercaseQuery) ||
      project.description.toLowerCase().includes(lowercaseQuery) ||
      project.technologies.some(tech => tech.toLowerCase().includes(lowercaseQuery))
    );
  }

  getProjectsByTechnology(locale: SupportedLocale, technology: string) {
    const projects = this.getProjects(locale);
    return projects.filter(project => 
      project.technologies.some(tech => 
        tech.toLowerCase() === technology.toLowerCase()
      )
    );
  }

  getSkillsByCategory(locale: SupportedLocale, category: string) {
    const skillCategories = this.getSkills(locale);
    const targetCategory = skillCategories.find(cat => 
      cat.category.toLowerCase() === category.toLowerCase()
    );
    return targetCategory ? targetCategory.skills : [];
  }
}

// Export singleton instance
export const cvDataManager = new CVDataManagerImpl();