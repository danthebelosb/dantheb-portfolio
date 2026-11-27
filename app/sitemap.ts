import type { MetadataRoute } from 'next';
import { projects } from '../lib/projects';
import { site } from '../lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const u = site.url.replace(/\/$/, '');
  return [{ url: `${u}/` }, ...projects.map((p) => ({ url: `${u}/cases/${p.slug}` })), { url: `${u}/privacidade` }];
}
