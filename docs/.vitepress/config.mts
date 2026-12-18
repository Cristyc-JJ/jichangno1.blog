import { defineConfig } from 'vitepress';
import { BRANDS } from '../data/brands';

const HOSTNAME = 'https://jichangno1.blog';

function normalizeCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/';
  if (relativePath.endsWith('/index.md')) {
    return '/' + relativePath.slice(0, -'index.md'.length);
  }
  if (relativePath.endsWith('.md')) {
    return '/' + relativePath.slice(0, -'.md'.length) + '/';
  }
  return '/' + relativePath;
}

export default defineConfig({
  lang: 'zh-CN',
  title: '机场No.1',
  titleTemplate: ':title - 机场No.1',
  description:
    '机场No.1 整理边缘节点、极连云、光年梯等 12 家机场的套餐与使用条件。按预算、流量和设备对照，查看月付与年付差异、客户端教程及常见故障排查。',
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#5834E7' }],
    ['meta', { property: 'og:site_name', content: '机场No.1' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${HOSTNAME}/og-cover.svg` }]
  ],
  sitemap: {
    hostname: HOSTNAME,
    transformItems(items) {
      return items
        .filter((item) => {
          const url = item.url || '';
          return !url.includes('404') && !url.includes('search');
        })
        .map((item) => ({
          ...item,
          lastmod: '2026-12-18'
        }));
    }
  },
  transformHead({ pageData }) {
    const heads: any[] = [];
    if (pageData.relativePath === '404.md') {
      heads.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
      return heads;
    }

    const path = normalizeCanonicalPath(pageData.relativePath);
    const canonical = `${HOSTNAME}${path}`;
    const title = pageData.frontmatter.seoTitle || pageData.title || '机场No.1';
    const desc = pageData.frontmatter.description || pageData.description || '';

    heads.push(['link', { rel: 'canonical', href: canonical }]);
    heads.push(['meta', { property: 'og:url', content: canonical }]);
    heads.push(['meta', { property: 'og:title', content: title }]);
    if (desc) {
      heads.push(['meta', { property: 'og:description', content: desc }]);
    }
    heads.push([
      'meta',
      {
        property: 'og:type',
        content: pageData.frontmatter.layout === 'article' ? 'article' : 'website'
      }
    ]);

    // Structured data JSON-LD
    if (path === '/') {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${HOSTNAME}/#organization`,
              name: '机场No.1',
              url: `${HOSTNAME}/`,
              logo: `${HOSTNAME}/brand/logo-light.svg`
            },
            {
              '@type': 'WebSite',
              '@id': `${HOSTNAME}/#website`,
              name: '机场No.1',
              url: `${HOSTNAME}/`,
              inLanguage: 'zh-CN',
              publisher: { '@id': `${HOSTNAME}/#organization` },
              description: desc
            },
            {
              '@type': 'WebPage',
              '@id': `${HOSTNAME}/#webpage`,
              url: `${HOSTNAME}/`,
              name: title,
              isPartOf: { '@id': `${HOSTNAME}/#website` },
              inLanguage: 'zh-CN',
              datePublished: '2026-12-18',
              dateModified: '2026-12-18',
              description: desc
            }
          ]
        })
      ]);
    } else {
      // BreadcrumbList for inner pages
      const segments = path.split('/').filter(Boolean);
      const itemListElement = [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: HOSTNAME + '/'
        }
      ];
      let acc = '';
      segments.forEach((seg, idx) => {
        acc += `/${seg}`;
        const isLast = idx === segments.length - 1;
        itemListElement.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: isLast ? pageData.title || seg : seg,
          item: `${HOSTNAME}${acc}/`
        });
      });

      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement
        })
      ]);

      if (path === '/ranking/') {
        heads.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: '机场No.1 十二家机场完整排行榜',
            numberOfItems: BRANDS.length,
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            itemListElement: BRANDS.map((b) => ({
              '@type': 'ListItem',
              position: b.orderNum,
              name: b.name,
              url: `${HOSTNAME}/brands/${b.slug}/`
            }))
          })
        ]);
      }

      if (pageData.frontmatter.layout === 'hub') {
        heads.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: pageData.title,
            description: desc,
            url: canonical,
            inLanguage: 'zh-CN',
            isPartOf: { '@id': `${HOSTNAME}/#website` }
          })
        ]);
      }

      if (
        pageData.frontmatter.layout === 'article' ||
        pageData.frontmatter.layout === 'brand'
      ) {
        const schemaType =
          path.startsWith('/wiki/') || path.startsWith('/clients/')
            ? 'TechArticle'
            : 'Article';
        heads.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': schemaType,
            headline: pageData.title,
            description: desc,
            image: `${HOSTNAME}/og-cover.svg`,
            datePublished: '2026-12-18',
            dateModified: '2026-12-18',
            mainEntityOfPage: canonical,
            inLanguage: 'zh-CN',
            author: {
              '@type': 'Organization',
              name: '机场No.1 编辑部',
              url: `${HOSTNAME}/about/`
            },
            publisher: {
              '@type': 'Organization',
              name: '机场No.1',
              url: HOSTNAME + '/'
            }
          })
        ]);
      }
    }

    return heads;
  }
});
