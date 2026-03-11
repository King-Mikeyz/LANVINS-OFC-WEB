import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutManifesto from './components/AboutManifesto';
import LookbookGallery from './components/LookbookGallery';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        {/* Primary Meta */}
        <title>LANVINS OFC — Alté Fashion House | Avant-Garde Streetwear & Couture</title>
        <meta
          name="description"
          content="LANVINS OFC is a premium alté fashion house blending pan-African streetwear with avant-garde couture. 5+ years of redefining fashion culture. Shop bespoke drops & book a styling session."
        />
        <meta name="keywords" content="alté fashion, avant-garde streetwear, pan-African couture, LANVINS OFC, bespoke fashion, Y2K fashion, edgy fashion brand" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="LANVINS OFC — Alté Fashion House" />
        <meta
          property="og:description"
          content="Where pan-African streetwear meets avant-garde couture. Unapologetically bold. Uncompromisingly authentic."
        />
        <meta property="og:image" content="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80&fit=crop" />
        <meta property="og:url" content="https://lanvinsofc.com" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="LANVINS OFC — Alté Fashion House" />
        <meta
          name="twitter:description"
          content="Where pan-African streetwear meets avant-garde couture. Unapologetically bold."
        />

        {/* Viewport & Charset */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="canonical" href="https://lanvinsofc.com" />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <AboutManifesto />
        <LookbookGallery />
        <Features />
      </main>
      <Footer />
    </HelmetProvider>
  );
}
