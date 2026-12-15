import { site } from '@/lib/site';
import { photos } from '@/lib/gallery';

export const dynamic = 'force-static';

// Lists every page, plus the gallery photos so they can show up in Google Images.
export default function sitemap() {
  const now = new Date();
  return [
    {
      url: `${site.url}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${site.url}/og-image.jpg`, `${site.url}/images/slide-1.webp`, `${site.url}/images/rajiv1.webp`],
    },
    {
      url: `${site.url}/gallery/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
      images: photos.map((p) => `${site.url}${p.src}`),
    },
  ];
}
