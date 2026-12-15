import Link from 'next/link';
import Navbar from '@/components/Navbar';
import MobileTopBar from '@/components/MobileTopBar';
import MobileTabBar from '@/components/MobileTabBar';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ArrowRight } from '@/components/Icons';

import { site } from '@/lib/site';

export const metadata = {
  title: 'Photo Gallery: Weddings, Portraits & Events in Nairobi',
  description: 'Browse wedding, portrait, maternity, graduation and corporate event photography by Ecotop Silent Media (ESM), a photography studio in Nairobi, Kenya.',
  alternates: { canonical: '/gallery/' },
  openGraph: { url: '/gallery/', title: 'Gallery | Ecotop Silent Media, Nairobi' },
};

const galleryInfo = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${site.url}/gallery/#page`,
      url: `${site.url}/gallery/`,
      name: 'Photo Gallery | Ecotop Silent Media',
      description: 'Wedding, portrait, maternity, graduation and corporate event photography by Ecotop Silent Media in Nairobi, Kenya.',
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#business` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${site.url}/gallery/` },
      ],
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryInfo) }} />
      <div className="g-page">
        <div className="desktop-only"><Navbar /></div>
        <div className="mobile-only g-mtop"><MobileTopBar /></div>
        <header className="g-head">
          <div>
            <p className="eyebrow">Weddings <span /> Portraits <span /> Events <span /> Brands</p>
            <h1 className="g-title">The <em>Gallery</em></h1>
          </div>
          <p className="g-intro">
            Wedding, portrait, maternity and event photography by Ecotop Silent Media in Nairobi. Tap any photo to see it full size.
          </p>
        </header>
        <Link href="/gallery/#weddings" className="c-feature mobile-only">
          <img src="/images/thumbs/slide-2.webp" alt="Wedding couple portrait" />
          <span>
            <small>FEATURED STORY</small>
            <b>Forever begins here</b>
          </span>
        </Link>
        <Gallery />
        <div className="g-cta">
          <h2>Love what you see?</h2>
          <Link href="/#contact" className="btn btn-brand btn-lg">Book your shoot <ArrowRight width="18" height="18" /></Link>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
      <MobileTabBar />
    </>
  );
}
