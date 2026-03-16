'use client';

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  summary?: string;
  avatar?: string;
  website?: string;
  linkedin?: string;
  github?: string;
}

export interface LocalizedPersonalInfo {
  vi: PersonalInfo;
  en: PersonalInfo;
}