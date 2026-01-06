export interface ResumeData {
  text: string;
  fileName: string;
  uploadedAt: Date;
}

export interface JobDescription {
  text: string;
  company?: string;
  position?: string;
}

export interface CompanyValues {
  values: string[];
  mission?: string;
  culture?: string;
}

export interface CoverLetter {
  content: string;
  generatedAt: Date;
}

export interface CompatibilityScore {
  score: number; // 0-100
  breakdown: {
    skillsMatch: number;
    experienceMatch: number;
    culturalFit: number;
    overallFit: number;
  };
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

export interface ApplicationData {
  id?: string;
  userId?: string;
  resume: ResumeData;
  jobDescription: JobDescription;
  companyValues?: CompanyValues;
  coverLetter?: CoverLetter;
  compatibilityScore?: CompatibilityScore;
  createdAt: Date;
  updatedAt: Date;
}
