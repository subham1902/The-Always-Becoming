export type ViewType = 'home' | 'about' | 'pillars' | 'journal' | 'article';

export interface ContentItem {
  id: string;
  type: 'pillar' | 'journal';
  eyebrow: string; // e.g. BUILD, THINK, JULY 2026
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string[]; // split into paragraphs
  date?: string; // for journal entries
  author?: string;
  readingTime?: string;
}
