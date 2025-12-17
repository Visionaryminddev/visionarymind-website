import type { Metadata } from "next";
import "./globals.css";
import LiveChat from "@/components/LiveChat";

export const metadata: Metadata = {
  metadataBase: new URL('https://visionarymind.nl'),
  title: "VisionaryMind | Professionele Web & Mobiele App Ontwikkeling",
  description: "Enterprise-grade web applicaties, mobiele apps en e-commerce oplossingen. Transformeer jouw ideeën naar werkelijkheid met de nieuwste technologie. Next.js, React, Node.js experts.",
  keywords: ["web development", "mobiele app ontwikkeling", "e-commerce", "Next.js", "React", "Node.js", "maatwerk software"],
  authors: [{ name: "VisionaryMind" }],
  openGraph: {
    title: "VisionaryMind | Professionele Ontwikkelingsdiensten",
    description: "Bouw krachtige web apps, mobiele oplossingen en e-commerce platforms met moderne technologie.",
    type: "website",
    locale: 'nl_NL',
    siteName: 'VisionaryMind',
  },
  twitter: {
    card: 'summary_large_image',
    title: "VisionaryMind | Professionele Ontwikkelingsdiensten",
    description: "Enterprise-grade web apps, mobiele apps en e-commerce oplossingen.",
    creator: '@visionarymind',
  },
  alternates: {
    canonical: '/',
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VisionaryMind',
    url: 'https://visionarymind.nl',
    logo: 'https://visionarymind.nl/logo.png',
    description: 'Enterprise-grade web applicaties, mobiele apps en e-commerce oplossingen',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Amsterdam',
      addressCountry: 'NL',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+31-6-1234-5678',
      contactType: 'customer service',
      email: 'info@visionarymind.nl',
      availableLanguage: ['nl', 'en'],
    },
    sameAs: [
      'https://linkedin.com/company/visionarymind',
      'https://github.com/visionarymind',
      'https://twitter.com/visionarymind',
    ],
    offers: {
      '@type': 'AggregateOffer',
      offerCount: '6',
      offers: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web Applicatie Ontwikkeling',
            description: 'Op maat gemaakte web apps gebouwd met React, Next.js en moderne frameworks',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobiele App Ontwikkeling',
            description: 'Native iOS/Android of cross-platform apps met React Native en Flutter',
          },
        },
      ],
    },
  };

  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        {children}
        <LiveChat />
      </body>
    </html>
  );
}
