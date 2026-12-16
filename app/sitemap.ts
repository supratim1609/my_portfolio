import { MetadataRoute } from 'next';
import { getSortedPostsData } from '@/lib/blog';
import { CASE_STUDIES } from '@/lib/case-studies';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData();

  const blogUrls = posts.map((post) => ({
    url: `https://supratimdev.qzz.io/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const workUrls = CASE_STUDIES.map((cs) => ({
    url: `https://supratimdev.qzz.io/work/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [
    {
      url: 'https://supratimdev.qzz.io',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://supratimdev.qzz.io/resume',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://supratimdev.qzz.io/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://supratimdev.qzz.io/connect',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...workUrls,
    ...blogUrls,
  ];
}
