import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import AuthSessionProvider from "@/components/providers/SessionProvider";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description:
    "Independent GMAX, shear factor and infill depth testing for synthetic turf fields at Texas schools, cities and universities.",
  authors: [{ name: "Andrew Neal", url: `${SITE_URL}/about` }],
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // No canonical here: a canonical on the root layout is inherited by every
  // page and tells Google they are all copies of the homepage. See lib/seo.ts.
};

const offer = (name: string, description: string, price: string, unitText: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "USD",
    unitText,
  },
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      image: `${SITE_URL}/opengraph-image`,
      description:
        "Independent testing company for synthetic turf fields. Measures GMAX, shear factor and infill depth for schools, cities and universities in Texas. Does not install, clean or repair turf.",
      email: "andrew@fieldhealthsystems.com",
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/about#andrew-neal`,
        name: "Andrew Neal",
        jobTitle: "Founder",
        url: `${SITE_URL}/about`,
      },
      knowsAbout: [
        "GMAX testing",
        "ASTM F1936",
        "ASTM F355",
        "Synthetic turf field testing",
        "Infill depth testing",
        "Rotational traction testing",
      ],
      areaServed: [
        { "@type": "State", name: "Texas" },
        { "@type": "Place", name: "Dallas-Fort Worth, Texas" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Turf field testing",
        itemListElement: [
          offer(
            "Multi-field testing agreement",
            "Two visits a year with GMAX, shear factor and infill depth testing, a visual inspection, written reports and online history",
            "2500",
            "per field per year"
          ),
          offer(
            "One-time field test",
            "One visit with GMAX, shear factor and infill depth testing, a visual inspection and a written report",
            "3500",
            "per field, single visit"
          ),
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="theme-color" content="#0D1B2A" />
        <meta name="msapplication-TileColor" content="#0D1B2A" />
      </head>
      <body
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <AuthSessionProvider>
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
