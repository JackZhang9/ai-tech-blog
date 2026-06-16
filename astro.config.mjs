// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // 备案完成前先用 IP,拿到域名后改成 https://yourdomain.com
  site: 'http://1.12.48.226',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      // 双主题：跟随页面暗色/亮色模式
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
  server: {
    host: '127.0.0.1',
    port: 4321,
  },
  vite: {
    server: {
      // 允许局域网访问，方便手机预览
      host: true,
    },
  },
});
