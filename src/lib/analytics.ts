type GTagEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export function trackEvent({ action, category, label, value }: GTagEvent) {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
}

export const events = {
  calculatorUsed: (volume: number, roi: number) =>
    trackEvent({
      action: "calculator_used",
      category: "engagement",
      label: `volume_${volume}`,
      value: roi,
    }),

  studioConfigured: (material: string) =>
    trackEvent({
      action: "studio_configured",
      category: "engagement",
      label: material,
    }),

  quoteSubmitted: (source: string, volume: number) =>
    trackEvent({
      action: "quote_submitted",
      category: "conversion",
      label: source,
      value: volume,
    }),

  ctaClicked: (ctaName: string, page: string) =>
    trackEvent({
      action: "cta_clicked",
      category: "engagement",
      label: `${ctaName}_${page}`,
    }),

  pageViewed: (pageName: string) =>
    trackEvent({
      action: "page_view_custom",
      category: "navigation",
      label: pageName,
    }),

  faqExpanded: (question: string) =>
    trackEvent({
      action: "faq_expanded",
      category: "engagement",
      label: question,
    }),
};
