import { Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { BackButton } from "@/components/site/BackButton";
import { CareerTestCard } from "@/components/site/CareerTestBanner";

export const SITE_URL = "https://www.studyinkeralam.in";

export type AudienceConfig = {
  path: string;
  eyebrow: string;
  h1: string;
  lead: string;
  metaTitle: string;
  description: string;
  points: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
};

export function audienceHead(c: AudienceConfig) {
  const url = SITE_URL + c.path;
  return {
    meta: [
      { title: c.metaTitle },
      { name: "description", content: c.description },
      { property: "og:title", content: c.metaTitle },
      { property: "og:description", content: c.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function AudiencePage({ c }: { c: AudienceConfig }) {
  const url = SITE_URL + c.path;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: c.metaTitle,
        description: c.description,
        inLanguage: "en-IN",
        isPartOf: { "@type": "WebSite", name: "Study in Keralam", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Quilon Educational Consultancy Pvt. Ltd.", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <main className="pb-20 sm:pb-28">
        <section className="bg-brown pb-20 pt-32 sm:pb-24 sm:pt-40">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <BackButton className="mb-6" />
            <span className="eyebrow flex items-center gap-3 text-gold">
              <span className="gold-rule" />
              {c.eyebrow}
            </span>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.5vw,3.6rem)] text-ivory">{c.h1}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/75 sm:text-base">{c.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-consultation" className="btn btn-primary">
                Book a free consultation
              </Link>
              <a
                href="tel:+919497771392"
                className="rounded-full border border-gold/50 px-6 py-3 text-sm font-bold text-gold hover:bg-gold/10"
              >
                Call +91 94977 71392
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="-mt-10 grid gap-4 sm:grid-cols-3">
            {c.points.map((p) => (
              <div key={p.t} className="rounded-2xl border border-hairline bg-offwhite p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{p.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-brown">{p.d}</p>
              </div>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-extrabold text-brown sm:text-3xl">How we help, step by step</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.steps.map((s, i) => (
                <div key={s.t} className="rounded-2xl border border-hairline bg-offwhite p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-sm font-extrabold text-gold">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-brown">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-extrabold text-brown sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {c.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-hairline bg-offwhite p-5">
                  <summary className="cursor-pointer list-none font-display text-base font-extrabold text-brown">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-16">
            <CareerTestCard />
          </div>

          <section className="mt-12 rounded-2xl bg-brown p-8 text-offwhite sm:p-10">
            <h2 className="font-display text-2xl font-extrabold text-ivory">{c.ctaTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-offwhite/75">{c.ctaText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/book-consultation" className="btn btn-primary">
                Book a free consultation
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-gold/50 px-6 py-3 text-sm font-bold text-gold hover:bg-gold/10"
              >
                Contact us
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
