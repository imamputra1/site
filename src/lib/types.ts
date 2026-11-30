export interface About {
  title: string;
  description: string;
  slug: string;
}

export interface Project {
  title: string;
  description: string;
  slug: string;
  poster: string;
  techstack: string[];
  topic?: string;
  subtopic?: string;
  format?: string;
  tags?: string[];
  readingTime?: number;
  preview_url?: string;
  preview_status?: string;
  source_url?: string;
  source_status?: string;
}

export interface Article {
  title: string;
  description: string;
  publishedDate: string;
  poster: string;
  slug: string;
  topic?: string;
  subtopic?: string;
  format?: string;
  tags?: string[];
  readingTime?: number;
  authors?: string[];
}

export interface ContentMeta {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  type: 'article' | 'book' | 'project';
  topic: string;
  subtopic: string;
  format: string;
  tags: string[];
  authors: string[];
  readingTime: number;
  year: number;
  poster?: string;
}
