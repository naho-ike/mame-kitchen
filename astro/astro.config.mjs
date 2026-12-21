// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mamegurashi.com',
  build: {
    // 記事は /posts/<URL名>/、愛用品は /tools のように、いまのサイトと同じURLにする
    format: 'preserve',
  },
});
