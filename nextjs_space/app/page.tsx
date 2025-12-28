import { Metadata } from 'next';
import Script from 'next/script';
import { HomeClient } from './_components/home-client';

export const metadata: Metadata = {
  title: 'Pitch Deck Capital - AI-Powered Pitch Deck Analysis & Funding Success | #1 Investor-Ready Tool',
  description: 'Transform your pitch deck with AI-powered analysis. Get instant feedback, 1-100 funding score, and expert insights. Trusted by 500+ startups. 89% funding success rate. Start free!',
  keywords: 'pitch deck analysis, pitch deck scoring, AI pitch deck review, investor pitch deck, startup funding, pitch deck consultant, pitch deck feedback, fundraising, angel investors, venture capital, seed funding, series A, pitch deck template, investor presentation',
  authors: [{ name: 'Pitch Deck Capital' }],
  creator: 'Pitch Deck Capital',
  publisher: 'Pitch Deck Capital',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://pitchgenius.net',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pitchgenius.net',
    siteName: 'Pitch Deck Capital',
    title: 'Pitch Deck Capital - Turn Your Pitch Deck Into Funding Success',
    description: 'AI-powered pitch deck analysis with actionable insights. Get scored on 10 key investor criteria and optimize your deck to secure funding. Join 500+ funded startups.',
    images: [
      {
        url: 'https://pitchgenius.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pitch Deck Capital - AI-Powered Pitch Deck Analysis',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pitch Deck Capital - AI Pitch Deck Analysis',
    description: 'Get your pitch deck analyzed by AI. Improve your funding score and secure investor meetings.',
    images: ['https://pitchgenius.net/og-image.png'],
  },
};

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Pitch Deck Capital',
    description: 'AI-powered pitch deck analysis platform helping startups secure funding',
    url: 'https://pitchgenius.net',
    logo: 'https://pitchgenius.net/favicon.svg',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'hello@pitchgenius.net',
    },
    sameAs: [
      'https://twitter.com/pitchdeckcapital',
      'https://linkedin.com/company/pitch-deck-capital',
    ],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: '0',
      highPrice: '99',
      offerCount: '3',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '500',
      bestRating: '5',
      worstRating: '1',
    },
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Pitch Deck Analysis',
    provider: {
      '@type': 'Organization',
      name: 'Pitch Deck Capital',
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pitch Deck Analysis Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Free Pitch Deck Analysis',
            description: '1 analysis per month with basic scoring',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Starter Plan',
            description: '5 pitch deck analyses per month with detailed breakdown',
          },
          price: '19.00',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Professional Plan',
            description: '15 pitch deck analyses with advanced insights',
          },
          price: '49.00',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Premium Plan',
            description: 'Unlimited analyses, priority support, investor network access',
          },
          price: '99.00',
          priceCurrency: 'USD',
        },
      ],
    },
  };

  return (
    <>
      {/* Structured Data */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      
      <HomeClient />
    </>
  );
}
