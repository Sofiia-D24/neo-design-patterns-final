export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface HeaderData {
  fullName: string;
  title: string;
  contacts: ContactInfo;
}

export interface SummaryData {
  text: string;
}

export interface ProjectData {
  name: string;
  description: string;
  isRecent: boolean;
}

export interface ExperienceItem {
  position: string;
  company: string;
  start: string;
  end: string;
  projects: ProjectData[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  graduation: string;
}

export interface SkillsData {
  core: string[];
  tools: string[];
  languages: string[];
}

export interface ResumeModel {
  header: HeaderData;
  summary: SummaryData;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillsData;
}
