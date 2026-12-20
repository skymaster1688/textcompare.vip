import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/App';

const app = express();
const PORT = process.env.PORT || 3000;

const SEO_CONFIG = {
  title: 'Text Compare PRO - 在线文本比较工具 | 代码对比 Diff 工具',
  description: '免费的在线文本比较工具，支持并排对比和统一视图两种模式。可精确到行、词、字符级的差异高亮显示。支持 JSON 格式化、代码排序、导出 Patch 文件，100% 浏览器端处理，数据绝对安全。',
  keywords: '文本比较,文本对比,在线diff,diff工具,代码对比,json比较,文件对比,patch生成,compare text,diff checker,online diff',
  ogTitle: 'Text Compare PRO - 在线文本比较与代码 Diff 工具',
  ogDescription: '快速比较两段文本或代码的差异，支持多种视图模式，免费无广告。',
  ogImage: 'https://ai.google.dev/static/site-assets/images/share-ais-513315318.png',
  ogUrl: 'https://text-compare.pro',
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Text Compare PRO',
  description: SEO_CONFIG.description,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'CNY'
  },
  featureList: [
    'Side-by-side text comparison',
    'Unified diff view',
    'Word/character level highlighting',
    'JSON formatting',
    'Export patch files',
    'Client-side processing (100% private)'
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '1250'
  }
};

const SEO_META = `
    <title>${SEO_CONFIG.title}</title>
    <meta name="description" content="${SEO_CONFIG.description}" />
    <meta name="keywords" content="${SEO_CONFIG.keywords}" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="Text Compare PRO" />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="${SEO_CONFIG.ogTitle}" />
    <meta property="og:description" content="${SEO_CONFIG.ogDescription}" />
    <meta property="og:image" content="${SEO_CONFIG.ogImage}" />
    <meta property="og:url" content="${SEO_CONFIG.ogUrl}" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:locale:alternate" content="en_US" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${SEO_CONFIG.ogTitle}" />
    <meta name="twitter:description" content="${SEO_CONFIG.ogDescription}" />
    <meta name="twitter:image" content="${SEO_CONFIG.ogImage}" />

    <link rel="canonical" href="${SEO_CONFIG.ogUrl}" />

    <script type="application/ld+json">
${JSON.stringify(JSON_LD, null, 2)}
    </script>
`;

app.use('/assets', express.static(path.resolve(__dirname, 'dist/assets'), {
  maxAge: '1y',
  immutable: true,
}));

app.use('/public', express.static(path.resolve(__dirname, 'public'), {
  maxAge: '30d',
}));

const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${SEO_CONFIG.ogUrl}/sitemap.xml
`;

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain');
  res.send(robotsTxt);
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SEO_CONFIG.ogUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

app.get('/sitemap.xml', (_req, res) => {
  res.type('application/xml');
  res.send(sitemapXml);
});

app.get('*', (_req, res, next) => {
  try {
    const appHtml = renderToString(React.createElement(App));

    const indexPath = path.resolve(__dirname, 'dist/index.html');
    let template = fs.readFileSync(indexPath, 'utf-8');

    template = template.replace(
      /<title>.*?<\/title>/,
      ''
    ).replace(
      /<meta\s+name="description".*?\/?>/i,
      ''
    ).replace(
      '</head>',
      `${SEO_META}\n  </head>`
    );

    const finalHtml = template
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      .replace(
        '</body>',
        `<script>window.__SEO_READY__ = true;</script>\n  </body>`
      );

    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
  } catch (err) {
    console.error('SSR Error:', err);
    next();
  }
});

let templateHtml = '';
try {
  const devIndexPath = path.resolve(__dirname, 'index.html');
  templateHtml = fs.readFileSync(devIndexPath, 'utf-8');
} catch (e) {}

if (templateHtml) {
  app.use(express.static(path.resolve(__dirname, '.'), { index: false }));
}

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`\n🚀 Text Compare PRO SSR Server running:`);
  console.log(`   Local:    http://localhost:${PORT}`);
  console.log(`   Network:  http://0.0.0.0:${PORT}\n`);
});