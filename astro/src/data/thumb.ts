// 記事のサムネイル。YouTube の動画があれば動画のサムネイル、無ければ記事の1枚目の写真
import type { Post } from './types';

export function thumbOf(post: Post): { src: string; fallback?: string } {
  const yt = post.youtube;
  if (yt) {
    // ショートは maxresdefault を先に試し、無ければ mqdefault に戻す
    const src = `https://img.youtube.com/vi/${yt.id}/${yt.vertical ? 'maxresdefault' : 'mqdefault'}.jpg`;
    const fallback = yt.vertical ? `this.onerror=null;this.src='https://img.youtube.com/vi/${yt.id}/mqdefault.jpg'` : undefined;
    return { src, fallback };
  }
  return { src: post.image || '' };
}
