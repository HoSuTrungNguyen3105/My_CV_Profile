import { cvDataManager } from './cv-data-manager';
import { validateCVData } from './cv-validation';

// Test function to validate CV data structure
export function testCVData() {
  console.log('Testing CV Data Structure...');
  
  // Get the data
  const data = cvDataManager.getData();
  
  // Validate the data
  const validationResult = validateCVData(data);
  
  console.log('Validation Result:', validationResult);
  
  // Test data access methods
  console.log('\nTesting data access methods:');
  
  // Test personal info
  const personalInfoVi = cvDataManager.getPersonalInfo('vi');
  const personalInfoEn = cvDataManager.getPersonalInfo('en');
  console.log('Personal Info (VI):', personalInfoVi.name, '-', personalInfoVi.title);
  console.log('Personal Info (EN):', personalInfoEn.name, '-', personalInfoEn.title);
  
  // Test experience
  const experienceVi = cvDataManager.getExperience('vi');
  const experienceEn = cvDataManager.getExperience('en');
  console.log('Experience count (VI):', experienceVi.length);
  console.log('Experience count (EN):', experienceEn.length);
  
  // Test skills
  const skillsVi = cvDataManager.getSkills('vi');
  const skillsEn = cvDataManager.getSkills('en');
  console.log('Skill categories (VI):', skillsVi.length);
  console.log('Skill categories (EN):', skillsEn.length);
  
  // Test education
  const educationVi = cvDataManager.getEducation('vi');
  const educationEn = cvDataManager.getEducation('en');
  console.log('Education entries (VI):', educationVi.length);
  console.log('Education entries (EN):', educationEn.length);
  
  // Test projects
  const projectsVi = cvDataManager.getProjects('vi');
  const projectsEn = cvDataManager.getProjects('en');
  const featuredProjectsVi = cvDataManager.getFeaturedProjects('vi');
  const featuredProjectsEn = cvDataManager.getFeaturedProjects('en');
  console.log('Projects (VI):', projectsVi.length);
  console.log('Projects (EN):', projectsEn.length);
  console.log('Featured Projects (VI):', featuredProjectsVi.length);
  console.log('Featured Projects (EN):', featuredProjectsEn.length);
  
  // Test search functionality
  const searchResults = cvDataManager.searchProjects('en', 'hotel');
  console.log('Search results for "hotel":', searchResults.length);
  
  // Test technology filter
  const reactProjects = cvDataManager.getProjectsByTechnology('en', 'React');
  console.log('Projects using React:', reactProjects.length);
  
  return validationResult;
}

// Run test if this file is executed directly
if (typeof window === 'undefined' && require.main === module) {
  testCVData();
}