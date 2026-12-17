// Reports a successful lead to Google Analytics 4 and the Meta Pixel (if they are loaded).
export function trackLead(form: string) {
  try {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
    };
    if (typeof w.gtag === "function") w.gtag("event", "generate_lead", { form_name: form });
    if (typeof w.fbq === "function") w.fbq("track", "Lead", { content_name: form });
  } catch {
    // tracking must never break the form
  }
}
