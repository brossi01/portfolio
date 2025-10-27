export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  publishedAt: string;
  urlToImage: string | null;
  content: string | null;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export interface NewsSource {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  language: string;
  country: string;
}
