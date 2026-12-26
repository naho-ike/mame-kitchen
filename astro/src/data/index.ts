import raw from './site.json';
import type { SiteData, Post } from './types';

export const site = raw as SiteData;
export const posts = site.posts;
export const tools = site.tools;
export const postPath = (p: Pick<Post, 'slug'>) => `/posts/${p.slug}/`;

// 記事が1つもない分類は、ナビやメニューに出さない（記事を書けば自動で出てくる）
import { CATEGORIES } from '../site';
export const activeCategories = CATEGORIES.filter(c => posts.some(p => p.cat === c));
