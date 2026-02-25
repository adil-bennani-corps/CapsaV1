export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Capsa",
    url: "https://capsa.com",
    logo: "https://capsa.com/logo.png",
    description:
      "Packaging isotherme réutilisable de luxe pour franchises Lifestyle & Wellness.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rue du Commerce",
      addressLocality: "Bruxelles",
      addressCountry: "BE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "contact@capsa.com",
    },
    sameAs: [
      "https://www.linkedin.com/company/capsa",
      "https://www.instagram.com/capsa",
    ],
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  price: number;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image || "https://capsa.com/og-image.jpg",
    brand: { "@type": "Brand", name: "Capsa" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Capsa" },
    },
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Capsa Hub Bruxelles",
    description: "Centre logistique européen Capsa — Stockage et distribution de packaging premium.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zone Industrielle",
      addressLocality: "Bruxelles",
      postalCode: "1000",
      addressCountry: "BE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.8503,
      longitude: 4.3517,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  };
}
