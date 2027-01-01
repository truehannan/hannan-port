import { githubProfileUrl, socialLinks, site } from './index';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attrs)) {
    element.setAttribute(key, value);
  }
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

/**
 * Applies SEO metadata from site.manifest.json at runtime.
 * index.html ships neutral placeholder tags; this keeps every personal
 * detail inside the manifest.
 */
export function applySeoFromManifest(): void {
  const { seo } = site;

  document.title = seo.title;

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: seo.description,
  });
  upsertMeta('meta[name="keywords"]', {
    name: 'keywords',
    content: seo.keywords,
  });
  upsertMeta('meta[name="author"]', { name: 'author', content: site.name });
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: 'index, follow',
  });

  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: seo.title,
  });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: seo.description,
  });
  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: new URL(seo.ogImage, site.url).toString(),
  });
  upsertMeta('meta[property="og:url"]', {
    property: 'og:url',
    content: site.url,
  });
  upsertMeta('meta[property="og:type"]', {
    property: 'og:type',
    content: 'website',
  });
  upsertMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: seo.title,
  });

  upsertMeta('meta[name="twitter:card"]', {
    name: 'twitter:card',
    content: 'summary_large_image',
  });
  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: seo.title,
  });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: seo.description,
  });
  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: new URL(seo.ogImage, site.url).toString(),
  });
  if (seo.twitterSite) {
    upsertMeta('meta[name="twitter:site"]', {
      name: 'twitter:site',
      content: seo.twitterSite,
    });
  }

  upsertLink('canonical', site.url);

  const sameAs = [
    githubProfileUrl(),
    ...socialLinks
      .map((social) => social.url)
      .filter((url) => url.startsWith('http')),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    description: seo.description,
    sameAs,
  };

  const existing = document.getElementById('manifest-jsonld');
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = 'manifest-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(jsonLd);
  document.head.appendChild(script);
}
