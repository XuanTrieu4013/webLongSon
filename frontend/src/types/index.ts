export interface CoreService {
  id: string;
  num: string;
  code: string;
  shortLabel: string;
  title: string;
  summary: string;
  overview: string;
  image: string;
  bullets: string[];
  benefits: { title: string; detail: string }[];
  tags: string[];
}

export interface HeroSlide {
  id: string;
  counter: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  isFinal?: boolean;
}

export type ProjectCategory =
  | 'AI & Phần mềm'
  | 'Máy chủ & Mạng'
  | 'AI Camera & ITS'
  | 'Bảo mật';

export interface FeaturedProject {
  id: string;
  category: ProjectCategory;
  title: string;
  summary: string;
  outcome: string;
  tags: string[];
  clientSector?: string;
  scope?: string[];
}

export interface NewsArticle {
  slug: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  content: string[];
  tags: string[];
}

export interface ContactPayload {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
  website?: string;
}

export interface ContactResponse {
  ok: boolean;
  referenceId: string;
  message: string;
}
