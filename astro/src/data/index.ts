import raw from './site.json';
import type { SiteData, Post } from './types';

export const site = raw as SiteData;
export const posts = site.posts;
export const tools = site.tools;
export const postPath = (p: Pick<Post, 'slug'>) => `/posts/${p.slug}/`;
