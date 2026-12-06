export type DocumentLevel = 'beginner' | 'medium' | 'advanced';
export type UserRole = 'user' | 'admin';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  parent_id: string | null;
  color?: string | null;
  short_form?: string | null;
  created_at?: string;
}

export interface QuizQuestion {
  id: string;
  document_id: string;
  question: string;
  options: string[];
  answer: number; // 0-based index of the correct option
}

export interface DocumentItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  body_html: string;
  category_id: string;
  file_url: string;
  thumbnail_url: string | null;
  level: DocumentLevel;
  pages: number;
  file_size: string;
  tags: string[];
  download_count: number;
  view_count: number;
  is_featured: boolean;
  is_published?: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
  quiz_questions?: QuizQuestion[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  role: UserRole;
  created_at?: string;
}

export interface Bookmark {
  user_id: string;
  document_id: string;
  created_at?: string;
  document?: DocumentItem;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
}

export interface SiteContentItem {
  key: string;
  label: string;
  section: string;
  content: string;
  updated_at?: string;
}

