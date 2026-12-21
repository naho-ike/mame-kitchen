// build.js が書き出す src/data/site.json の形
export interface MenuItem { name: string; desc: string; url: string; sponsored: boolean }
export interface Post {
  id: string;
  slug: string;
  title: string;
  cat: string;
  date: string;
  pickup: boolean;
  desc: string;
  image: string;
  searchText: string;
  youtube: { id: string; vertical: boolean } | null;
  lead: string;
  /** 本文。build.js がNotionから安全に組み立て済みのHTML */
  bodyHtml: string;
  tocHtml: string;
  menu: MenuItem[];
  memoHtml: string;
}
export interface Shop { label: string; url: string; sponsored: boolean }
export interface Tool { id: string; name: string; size: string; img: string; noteHtml: string; shops: Shop[] }
export interface ToolGroup { name: string; en: string; ids: string[] }
export interface SiteData { posts: Post[]; tools: Tool[]; toolGroups: ToolGroup[]; redirects: string[] }
