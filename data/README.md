# CV Data Structure

This directory contains the structured data for Hồ Sử Trung Nguyên's CV website. The data is organized in TypeScript files with full type safety and internationalization support.

## Structure Overview

### Interfaces (`/interfaces`)
- `PersonalInfo.ts` - Personal information structure
- `Experience.ts` - Work experience structure
- `Skills.ts` - Skills and competencies structure
- `Education.ts` - Educational background structure
- `Projects.ts` - Project portfolio structure
- `CVData.ts` - Main CV data container and manager interface

### Data Files (`/data`)
- `personal-info.ts` - Personal information (name, title, contact details)
- `experience.ts` - Work experience and internships
- `skills.ts` - Technical skills organized by categories
- `education.ts` - Educational background
- `projects.ts` - Project portfolio with detailed descriptions
- `cv-data.ts` - Main data aggregator
- `index.ts` - Export barrel for all data

### Utilities (`/utils`)
- `cv-data-manager.ts` - Data access and manipulation utilities
- `cv-validation.ts` - Data validation and integrity checks

## Features

### 🌐 Internationalization
All data supports both Vietnamese (`vi`) and English (`en`) languages:

```typescript
interface LocalizedPersonalInfo {
  vi: PersonalInfo;
  en: PersonalInfo;
}
```

### 🔒 Type Safety
Full TypeScript support with strict typing:

```typescript
interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  type: 'internship' | 'full-time' | 'part-time' | 'contract' | 'freelance';
  // ... more fields
}
```

### ✅ Data Validation
Built-in validation for data integrity:

```typescript
import { validateCVData } from '@/utils/cv-validation';

const result = validateCVData(cvData);
if (!result.isValid) {
  console.log('Errors:', result.errors);
}
```

### 🔍 Data Access
Easy data access with utility methods:

```typescript
import { cvDataManager } from '@/utils/cv-data-manager';

// Get localized data
const personalInfo = cvDataManager.getPersonalInfo('vi');
const projects = cvDataManager.getFeaturedProjects('en');

// Search and filter
const searchResults = cvDataManager.searchProjects('en', 'React');
const reactProjects = cvDataManager.getProjectsByTechnology('en', 'React');
```

## Data Categories

### Personal Information
- Name, title, location
- Contact details (email, phone)
- Professional summary
- Social links (LinkedIn, GitHub, website)

### Experience
- Company, position, location
- Employment dates and type
- Responsibilities and achievements
- Technologies used

### Skills
- Organized by categories (Frontend, Backend, Database, Tools)
- Skill levels (beginner, intermediate, advanced, expert)
- Years of experience
- Icons for visual representation

### Education
- Institution, degree, major
- Study period and status
- GPA and achievements
- Relevant courses

### Projects
- Project details and descriptions
- Technologies and role
- Team size and responsibilities
- Links to demos and repositories
- Featured project highlighting

## Usage Examples

### Getting Personal Information
```typescript
import { cvDataManager } from '@/utils/cv-data-manager';

const personalInfo = cvDataManager.getPersonalInfo('vi');
console.log(personalInfo.name); // "Hồ Sử Trung Nguyên"
console.log(personalInfo.title); // "Web Developer"
```

### Filtering Projects by Technology
```typescript
const reactProjects = cvDataManager.getProjectsByTechnology('en', 'React');
console.log(reactProjects.length); // Number of React projects
```

### Validating Data
```typescript
import { validateCVData } from '@/utils/cv-validation';

const validation = validateCVData(cvData);
if (validation.isValid) {
  console.log('✅ Data is valid');
} else {
  console.log('❌ Validation errors:', validation.errors);
}
```

## Updating Data

### Adding New Experience
```typescript
cvDataManager.addExperience({
  vi: { /* Vietnamese experience data */ },
  en: { /* English experience data */ }
});
```

### Adding New Project
```typescript
cvDataManager.addProject({
  vi: { /* Vietnamese project data */ },
  en: { /* English project data */ }
});
```

### Updating Personal Information
```typescript
cvDataManager.updatePersonalInfo('vi', {
  email: 'new-email@example.com',
  phone: '+84 XXX XXX XXX'
});
```

## Data Validation Rules

### Required Fields
- Personal info: name, title, email, location
- Experience: company, position, startDate, description
- Education: institution, degree, major, startDate
- Projects: name, description, technologies, startDate

### Format Validation
- Email: Valid email format
- URLs: Valid URL format for links
- Dates: YYYY-MM format
- Phone: Any format (flexible for international numbers)

### Content Guidelines
- Use professional language
- Keep descriptions concise but informative
- Include relevant keywords for SEO
- Maintain consistency between languages
- Update lastUpdated timestamp when making changes

## Maintenance

The data structure is designed for easy maintenance:

1. **Content Updates**: Modify data files directly
2. **Structure Changes**: Update interfaces first, then data
3. **Validation**: Run validation after changes
4. **Version Control**: All changes are tracked via Git

For validation, run:
```bash
node scripts/validate-cv-data.js
```

This ensures data integrity and TypeScript compilation success.