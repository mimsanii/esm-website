import { site } from '@/lib/site';

export const dynamic = 'force-static';

// Lets phones "Add to Home Screen" with ESM's name, colours and icon.
export default function manifest() {
  return {
    name: site.name,
    short_name: site.short,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf7f2',
    theme_color: '#8e1b1b',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
