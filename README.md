# AI Tech Blog

一个用 [Astro](https://astro.build) 搭建的、用于分享 AI 技术的个人博客最小可运行版本（MVP）。

> 公开、静态、零运行时依赖。文章用 Markdown 写在 Git 里，部署到任何静态托管即可。

## ✨ 特性

- 🏎 **极速静态站点** —— Astro 5 + 纯 SSG，无客户端 JS（仅主题切换）
- 📝 **Markdown + Git 工作流** —— 文章在 `src/content/posts/`，frontmatter 经 Zod 强类型校验
- 🎨 **暗 / 亮双主题** —— 跟随系统 + localStorage 记忆，无闪烁
- 🌏 **中文排版优化** —— 思源/苹方/雅黑字体栈、`text-justify: inter-ideograph`
- 🌈 **代码高亮** —— Shiki 双主题（`github-light` / `github-dark`），按页面主题自动切换
- 🏷 **标签 / 分类** —— `/tags` 总览 + `/tags/<tag>` 详情
- 📡 **RSS 订阅** —— `/rss.xml`
- 🗺 **Sitemap** —— `@astrojs/sitemap` 自动生成

## 🚀 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 本地开发（默认 http://127.0.0.1:4321）
npm run dev

# 3. 产出静态站点到 dist/
npm run build

# 4. 本地预览构建产物
npm run preview
```

> `dev` 启动后，局域网内可用 `http://<你电脑的内网IP>:4321/` 在手机预览。

## ✍️ 写一篇新文章

在 `src/content/posts/` 下新建一个 Markdown 文件：

```markdown
---
title: '你的文章标题'
description: '一句简介，会出现在首页卡片和 RSS 中'
pubDate: 2026-06-16
tags: ['LLM', 'RAG']        # 可选
draft: false                 # true 时不会出现在首页/RSS，预发布用
---

正文用标准 Markdown 写，**支持** `代码` 与 ```代码块```。
```

Frontmatter 字段说明（详见 `src/content/config.ts`）：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `title` | string | ✅ | 标题 |
| `description` | string | ✅ | 摘要 |
| `pubDate` | ISO date | ✅ | 发布日期 |
| `updatedDate` | ISO date | ❌ | 更新日期 |
| `tags` | string[] | ❌ | 标签数组 |
| `draft` | boolean | ❌ | 草稿，默认为 `false` |
| `heroImage` | string | ❌ | 封面图 URL |

## 📁 目录结构

```
e:\blog260616\
├── astro.config.mjs        # Astro 配置（Shiki 主题、site URL 等）
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.svg
└── src/
    ├── content/
    │   ├── config.ts       # Content Collection schema
    │   └── posts/          # 👈 把 .md 文章放在这里
    │       ├── hello-ai-world.md
    │       ├── rag-from-scratch.md
    │       └── agent-101.md
    ├── components/         # Header / Footer / PostCard / ThemeToggle ...
    ├── layouts/            # BaseLayout / PostLayout
    ├── pages/
    │   ├── index.astro     # 首页
    │   ├── about.md        # 关于
    │   ├── rss.xml.ts      # RSS 端点
    │   ├── posts/
    │   │   └── [...slug].astro   # 文章详情（动态路由）
    │   └── tags/
    │       ├── index.astro       # 标签总览
    │       └── [tag].astro       # 单个标签
    ├── styles/
    │   └── global.css      # 全局样式（含双主题 token）
    └── env.d.ts
```

## 🌐 部署建议

这是个纯静态站点（`output: 'static'`），可以部署到：

- **[Vercel](https://vercel.com)** —— 零配置，GitHub 关联即自动部署
- **[Cloudflare Pages](https://pages.cloudflare.com)** —— 全球 CDN，免费额度大
- **[GitHub Pages](https://pages.github.com)** —— 完全免费

部署前把 `astro.config.mjs` 里的 `site` 改成你最终的域名。

## 🛣 后续可加（MVP 之外）

- 全文搜索（[Pagefind](https://pagefind.app)）
- 评论（Giscus / Twikoo）
- 阅读量统计（Plausible / Umami）
- 国际化（`astro-i18n`）
- Newsletter（Buttondown / Resend）

---

构建于 2026/06/16
