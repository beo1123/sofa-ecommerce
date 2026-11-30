export interface BlogArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnail: string | null;
  publishedAt: string | Date | null;
}

export interface BlogArticleCategory {
  id: number;
  name: string;
  slug: string;
}
