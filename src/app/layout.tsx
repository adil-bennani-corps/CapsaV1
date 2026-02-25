import type { Metadata } from "next";
import Script from "next/script";
import { dmSans, spaceGrotesk } from "@/styles/fonts";
import { organizationJsonLd } from "@/lib/json-ld";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "Capsa — Dominez la Rue. Magnifiez Votre Marque. | Packaging de Luxe B2B",
    template: "%s | Capsa",
  },
  description:
    "Sécurisez votre excellence thermique et transformez chaque client en ambassadeur grâce au premier packaging de luxe conçu comme un accessoire de mode viral. +5 900 impressions par sac.",
  keywords: [
    "packaging isotherme luxe",
    "sac réutilisable franchise",
    "ROI emballage marketing",
    "packaging premium B2B",
    "emballage isotherme réutilisable",
    "packaging UGC matcha coffee",
    "sac isotherme personnalisable franchise",
    "conformité emballage 2030",
  ],
  metadataBase: new URL("https://capsa.com"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Capsa",
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body className="min-h-screen bg-ceramic text-anthracite antialiased">
        {children}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
