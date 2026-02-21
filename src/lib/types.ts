export type ModalityType = "crispr" | "aso" | "small_molecule";

export type PipelinePhase =
  | "discovery"
  | "preclinical"
  | "ind_enabling"
  | "phase_1"
  | "phase_2"
  | "phase_3"
  | "approved";

export interface PipelineCandidate {
  id: string;
  name: string;
  modality: ModalityType;
  target: string;
  indication: string;
  phase: PipelinePhase;
  progressPercent: number;
  description: string;
  mechanism: string;
  status: string;
}

export interface Modality {
  id: ModalityType;
  name: string;
  shortName: string;
  description: string;
  mechanism: string;
  advantages: string[];
  colorVar: string;
  icon: string;
  detailedDescription: string;
  comparisonData: {
    feature: string;
    ours: string;
    traditional: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export type NewsCategory =
  | "pipeline"
  | "funding"
  | "partnership"
  | "conference";

export interface NewsUpdate {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: NewsCategory;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  detailedBio: string;
  avatar?: string;
  linkedIn?: string;
  expertise: string[];
}

export interface ContactInquiry {
  type: "partnership" | "investment" | "clinical_trial" | "media" | "general";
  name: string;
  email: string;
  organization?: string;
  title?: string;
  message: string;
}

export interface Partnership {
  id: string;
  name: string;
  logoText: string;
  type: string;
  description: string;
  url?: string;
}

export interface DiseaseInfo {
  name: string;
  gene: string;
  prevalence: string;
  approvedTherapies: string;
  description: string;
  symptoms: string[];
  currentTreatments: string;
  unmetNeed: string;
}

export interface CompanyInfo {
  name: string;
  founded: string;
  location: string;
  accelerator: string;
  mission: string;
  vision: string;
  focus: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
