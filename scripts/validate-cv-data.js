// Simple validation script for CV data
const fs = require('fs');
const path = require('path');

console.log('Validating CV Data Structure...');

// Check if all required files exist
const requiredFiles = [
  'interfaces/PersonalInfo.ts',
  'interfaces/Experience.ts',
  'interfaces/Skills.ts',
  'interfaces/Education.ts',
  'interfaces/Projects.ts',
  'interfaces/CVData.ts',
  'data/personal-info.ts',
  'data/experience.ts',
  'data/skills.ts',
  'data/education.ts',
  'data/projects.ts',
  'data/cv-data.ts',
  'utils/cv-data-manager.ts',
  'utils/cv-validation.ts'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} missing`);
    allFilesExist = false;
  }
});

if (allFilesExist) {
  console.log('\n✅ All required files are present!');
  console.log('\nCV Data Structure Summary:');
  console.log('- TypeScript interfaces for type safety');
  console.log('- Structured data files with Vietnamese and English content');
  console.log('- Data manager for easy access and manipulation');
  console.log('- Validation utilities for data integrity');
  console.log('- Support for personal info, experience, skills, education, and projects');
} else {
  console.log('\n❌ Some files are missing!');
  process.exit(1);
}

// Check TypeScript compilation
console.log('\nChecking TypeScript compilation...');
const { execSync } = require('child_process');

try {
  execSync('npx tsc --noEmit', { stdio: 'pipe' });
  console.log('✅ TypeScript compilation successful!');
} catch (error) {
  console.log('❌ TypeScript compilation failed:');
  console.log(error.stdout.toString());
  process.exit(1);
}