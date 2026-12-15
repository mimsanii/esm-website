import './globals.css';
import { site, activeSocials } from '@/lib/site';

const title = 'Ecotop Silent Media | Photography Studio in Nairobi, Kenya';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s | Ecotop Silent Media' },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'Photography',
  keywords: [
    'Ecotop Silent Media', 'ESM', 'Ecotop', 'photographer Nairobi', 'photography studio Nairobi',
    'wedding photographer Nairobi', 'wedding photographer Kenya', 'maternity shoot Nairobi',
    'portrait photographer Nairobi', 'graduation photos Nairobi', 'corporate event photography Kenya',
  ],
  alternates: { canonical: '/' },
  // Let Google show big photo previews and full snippets in search
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: '/',
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Ecotop Silent Media, photography studio in Nairobi' }],
  },
  twitter: { card: 'summary_large_image', title, description: site.description, images: ['/og-image.jpg'] },
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#8e1b1b' };

// Who ESM is, for Google: website name, the business, its address and contacts.
const sameAs = activeSocials().map(([, v]) => v);
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      alternateName: [site.short, 'Ecotop Silent Media Kenya', 'Ecotop'],
      inLanguage: 'en-KE',
      publisher: { '@id': `${site.url}/#business` },
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${site.url}/#business`,
      name: site.name,
      alternateName: site.short,
      slogan: site.tagline,
      description: site.description,
      url: `${site.url}/`,
      logo: { '@type': 'ImageObject', url: `${site.url}/logo.png`, width: 597, height: 418 },
      image: [`${site.url}/og-image.jpg`, `${site.url}/images/slide-1.webp`, `${site.url}/images/slide-2.webp`],
      telephone: site.phone.replace(/\s/g, ''),
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address,
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi',
        addressCountry: 'KE',
      },
      areaServed: [{ '@type': 'City', name: 'Nairobi' }, { '@type': 'Country', name: 'Kenya' }],
      founder: { '@type': 'Person', name: site.director, jobTitle: 'Managing Director' },
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: site.phone.replace(/\s/g, ''),
        contactType: 'customer service',
        areaServed: 'KE',
        availableLanguage: ['English', 'Swahili'],
      }],
      knowsAbout: ['Wedding photography', 'Portrait photography', 'Maternity photography', 'Graduation photography', 'Corporate event photography', 'Videography'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Photography services',
        itemListElement: ['Wedding photography', 'Portrait sessions', 'Maternity & baby shower shoots', 'Family & graduation photos', 'Corporate & event coverage']
          .map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, areaServed: 'Nairobi, Kenya' } })),
      },
      ...(sameAs.length ? { sameAs } : {}),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
