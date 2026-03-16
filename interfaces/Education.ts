'use client';

export interface Education {
  id: string;
  institution: string;
  degree: string;
  major: string;
  location: string;
  startDate: string;
  endDate?: string; // undefined means currently studying
  gpa?: string;
  description?: string;
  achievements?: string[];
  relevantCourses?: string[];
  status: 'completed' | 'in-progress' | 'expected';
}

export interface LocalizedEducation {
  vi: Education;
  en: Education;
}

export interface EducationData {
  education: LocalizedEducation[];
}