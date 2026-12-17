import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { headOffice } from "@/data/offices";

const SITE = "https://www.studyinkeralam.in";
const PATH = "/terms";
const META_TITLE = "Terms and Conditions | Study in Keralam — Quilon Educational Consultancy";
const DESCRIPTION = "Terms and conditions for using the Study in Keralam website and the admission guidance services of Quilon Educational Consultancy.";

type Section = { h: string; p?: string[]; ul?: string[] };

const page: {
  title: string;
  lead: string;
  updated: string;
  highlights: { t: string; d: string }[];
  sections: Section[];
} = {
  "title": "Terms and Conditions",
  "lead": "The simple ground rules for using our website and our admission guidance services.",
  "updated": "December 17, 2026",
  "highlights": [
    {
      "t": "What we do",
      "d": "Free counselling and admission guidance for colleges in Kerala."
    },
    {
      "t": "No guarantees",
      "d": "We guide you well, but seats and results are decided by colleges and authorities."
    },
    {
      "t": "Verify details",
      "d": "Fees, seats and dates change. Always confirm with the official notification."
    }
  ],
  "sections": [
    {
      "h": "About our services",
      "p": [
        "Quilon Educational Consultancy provides admission guidance for colleges in Kerala. This includes counselling, course and college selection, entrance exam guidance, help with applications and documents, hostel guidance and follow-up through the admission process. Our services are for students in Kerala, across India and abroad, including Gulf and NRI students.",
        "By using this Site or our services, you agree to these terms."
      ]
    },
    {
      "h": "No guarantee of admission",
      "p": [
        "We give you dedicated guidance, but we do not guarantee admission to any college, course or seat. Final decisions rest with the colleges, universities and government admission authorities."
      ]
    },
    {
      "h": "Accuracy of information",
      "p": [
        "We try to keep the information on the Site accurate and up to date. Fees, seat numbers, cut-offs, eligibility rules and dates are set by colleges and authorities and can change without notice. Please confirm important details with the official notification or the college before you decide. We are not responsible for outcomes that depend on outdated or changed third-party information."
      ]
    },
    {
      "h": "Career test and other tools",
      "p": [
        "The career test and other tools linked from our Site give suggestions based on the answers you provide. They are a starting point for a conversation with our counsellors, not a final or professional recommendation. If a tool has a fee, the fee is shown on that page before you pay."
      ]
    },
    {
      "h": "How you use the Site",
      "p": [
        "When you use our Site or services, please agree not to:"
      ],
      "ul": [
        "Give false or misleading information.",
        "Use the Site for any unlawful purpose.",
        "Try to disrupt or damage how the Site works, or send spam through our forms."
      ]
    },
    {
      "h": "Fees and services",
      "p": [
        "The first consultation is free. If you choose a paid service, our counsellor will tell you the fee and what it covers in writing before you pay. Refunds are covered by our Refund Policy."
      ]
    },
    {
      "h": "Our content",
      "p": [
        "The text, graphics, logos and design on this Site belong to Quilon Educational Consultancy unless stated otherwise. Please do not copy or reuse them without our permission."
      ]
    },
    {
      "h": "Limits on our liability",
      "p": [
        "As far as the law allows, Quilon Educational Consultancy is not liable for indirect or consequential loss arising from your use of the Site or from decisions you make based on information on it."
      ]
    },
    {
      "h": "Links to other websites",
      "p": [
        "The Site may link to other websites, such as college websites, official notifications or our career test page. We are not responsible for the content or practices of those sites."
      ]
    },
    {
      "h": "Governing law",
      "p": [
        "These terms are governed by the laws of India. Any dispute will be subject to the courts in Kollam, Kerala."
      ]
    },
    {
      "h": "Changes to these terms",
      "p": [
        "We may update these terms from time to time. If you keep using the Site after an update, it means you accept the updated terms."
      ]
    }
  ]
};

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: META_TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: META_TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE + PATH },
    ],
    links: [{ rel: "canonical", href: SITE + PATH }],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <main className="pb-20 sm:pb-28">
        <section className="bg-brown pb-20 pt-32 sm:pb-24 sm:pt-40">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <span className="eyebrow flex items-center gap-3 text-gold">
              <span className="gold-rule" />
              Legal
            </span>
            <h1 className="mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-ivory">{page.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/75 sm:text-base">
              {page.lead}
            </p>
            <p className="mt-6 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Last updated: {page.updated}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="-mt-10 grid gap-4 sm:grid-cols-3">
            {page.highlights.map((h) => (
              <div key={h.t} className="rounded-2xl border border-hairline bg-offwhite p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{h.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-brown">{h.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-6">
            {page.sections.map((s, i) => (
              <section key={s.h} className="rounded-2xl border border-hairline bg-offwhite p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-sm font-extrabold text-gold">
                    {i + 1}
                  </span>
                  <div className="text-sm leading-relaxed text-muted-foreground">
                    <h2 className="font-display text-lg font-extrabold text-brown">{s.h}</h2>
                    {s.p?.map((para) => (
                      <p key={para} className="mt-3">
                        {para}
                      </p>
                    ))}
                    {s.ul ? (
                      <ul className="mt-3 list-disc space-y-2 pl-5">
                        {s.ul.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </section>
            ))}

            <section className="rounded-2xl bg-brown p-6 text-offwhite sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Contact us</p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-ivory">
                Quilon Educational Consultancy
              </h2>
              <p className="mt-2 text-sm text-offwhite/75">
                {headOffice.label} &ndash; {headOffice.address}
              </p>
              <div className="mt-4 space-y-1 text-sm">
                <p>
                  Email:{" "}
                  <a href="mailto:info@quilonconsultancy.com" className="font-semibold text-gold hover:text-offwhite">
                    info@quilonconsultancy.com
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a href="tel:+919497771392" className="font-semibold text-gold hover:text-offwhite">
                    +91 94977 71392
                  </a>{" "}
                  /{" "}
                  <a href="tel:+919207774401" className="font-semibold text-gold hover:text-offwhite">
                    +91 92077 74401
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 text-xs font-bold">
            <Link to="/privacy" className="rounded-full border border-hairline px-4 py-2 text-brown hover:border-gold hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="rounded-full border border-hairline px-4 py-2 text-brown hover:border-gold hover:text-gold">
              Terms and Conditions
            </Link>
            <Link to="/refund" className="rounded-full border border-hairline px-4 py-2 text-brown hover:border-gold hover:text-gold">
              Refund Policy
            </Link>
            <Link to="/" className="ml-auto rounded-full bg-brown px-5 py-2 text-offwhite hover:bg-ink">
              &larr; Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
