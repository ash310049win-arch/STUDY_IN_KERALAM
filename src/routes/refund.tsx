import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { headOffice } from "@/data/offices";

const SITE = "https://www.studyinkeralam.in";
const PATH = "/refund";
const META_TITLE = "Refund Policy | Study in Keralam — Quilon Educational Consultancy";
const DESCRIPTION = "Refund policy for service fees paid to Quilon Educational Consultancy for admission guidance. The first consultation is free.";

type Section = { h: string; p?: string[]; ul?: string[] };

const page: {
  title: string;
  lead: string;
  updated: string;
  highlights: { t: string; d: string }[];
  sections: Section[];
} = {
  "title": "Refund Policy",
  "lead": "Clear, fair rules on fees and refunds for our admission guidance services.",
  "updated": "December 17, 2026",
  "highlights": [
    {
      "t": "Free consultation",
      "d": "Your first consultation costs nothing, so there is nothing to refund."
    },
    {
      "t": "In writing",
      "d": "Any paid service comes with its fee and refund terms in writing before you pay."
    },
    {
      "t": "Third-party fees",
      "d": "Fees you pay to colleges or exam bodies follow their own refund rules."
    }
  ],
  "sections": [
    {
      "h": "About this policy",
      "p": [
        "This policy applies to service fees paid to Quilon Educational Consultancy for admission guidance. It does not cover fees you pay directly to colleges, universities or examination bodies."
      ]
    },
    {
      "h": "Free consultation",
      "p": [
        "The first consultation you book through our website is free of charge and is not covered by this policy."
      ]
    },
    {
      "h": "Paid services",
      "p": [
        "If you choose a paid service, such as application processing, document support or coaching guidance, our counsellor will explain the fee and the refund terms for that service in writing, by invoice, service agreement or email, before you pay. Those written terms apply to that service."
      ]
    },
    {
      "h": "General principles",
      "ul": [
        "Whether a refund is possible, and how much, depends on how much of the service has been delivered when you ask. A request before work has started is treated differently from one after applications are under way.",
        "Fees paid to third parties on your behalf, such as college application fees, entrance exam fees, admission fees or hostel deposits, are generally not refundable by us, because they follow the rules of the college or the authority that received them.",
        "If you were charged twice for the same service or a technical problem stopped you from receiving what you paid for, contact us and we will put it right.",
        "Please send refund requests in writing to info@quilonconsultancy.com, with your name, phone number, the service and the reason."
      ]
    },
    {
      "h": "Processing time",
      "p": [
        "When a refund is approved, we process it within 15 to 30 business days, to the original payment method where possible."
      ]
    },
    {
      "h": "When fees are generally not refundable",
      "ul": [
        "The service has already been substantially delivered, for example counselling sessions are complete or applications have been submitted.",
        "The information you gave us was false or incomplete and this affected the service.",
        "You decide not to go ahead after we have delivered the agreed service, including after an application has been submitted to a college.",
        "The outcome you hoped for, such as a particular seat or rank, was not achieved. Admission decisions are made by colleges and authorities."
      ]
    },
    {
      "h": "Contact for refund requests",
      "p": [
        "For any question about fees or refunds, write to us at info@quilonconsultancy.com or call +91 94977 71392."
      ]
    }
  ]
};

export const Route = createFileRoute("/refund")({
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
