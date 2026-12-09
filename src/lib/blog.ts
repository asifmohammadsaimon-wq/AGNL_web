import blogData from "@/content/blog.json";
import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface BlogPost {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  categories: string[];
  date: string;
}

export interface BlogRecentPost {
  title: string;
  date: string;
  image: string;
  slug: string;
}

export interface BlogContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  featured: {
    sectionTitle: string;
    slug: string;
    title: string;
    image: string;
    imageAlt: string;
    categories: string[];
    date: string;
    author: string;
    excerpt: string;
    readMoreHref: string;
  };
  search: {
    placeholder: string;
  };
  categories: {
    label: string;
    items: string[];
  };
  recentPosts: {
    title: string;
    items: BlogRecentPost[];
  };
  posts: BlogPost[];
  pagination: {
    currentPage: number;
    totalPages: number;
  };
}

export const blogContent = blogData as BlogContent;
