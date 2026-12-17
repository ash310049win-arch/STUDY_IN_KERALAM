import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { headOffice } from "@/data/offices";

const SITE = "https://www.studyinkeralam.in";
const PATH = "/privacy";
const META_TITLE = "Privacy Policy | Study in Keralam — Quilon Educational Consultancy";
const DESCRIPTION = "How Study in Keralam (Quilon Educational Consultancy) collects, uses and protects the information that students and parents share with us.";

type Section = { h: string; p?: string[]; ul?: string[] };

const page: {
  title: string;
  lead: string;
  updated: string;
  highlights: { t: string; d: string }[];
  sections: Section[];
} = {
  "title": "Privacy Policy",
  "lead": "Your details are used only to guide you to the right college. This page explains what we collect, who sees it, and the choices you have.",
  "updated": "December 17, 2026",
  "highlights": [
    {
      "t": "What we collect",
      "d": "The details you type into our forms and chat: name, phone, email, and your course and district interests."
    },
    {
      "t": "Who sees it",
      "d": "Our counsellors and calling team. We never sell your information."
    },
    {
      "t": "Your choice",
      "d": "Ask us to correct or delete your details, or to stop contacting you, at any time."
    }
  ],
  "sections": [
    {
      "h": "About this policy",
      "p": [
        "Quilon Educational Consultancy (\"we\", \"us\", \"our\") runs Study in Keralam at studyinkeralam.in (the \"Site\"). We help students and parents in Kerala, across India and abroad, including the Gulf and NRI families, with admission to colleges in Kerala. This policy explains how we handle the information you share with us."
      ]
    },
    {
      "h": "Information we collect",
      "p": [
        "We collect the information you give us directly:"
      ],
      "ul": [
        "Free consultation form: name, phone number, email, current study level, where you live, districts and courses you are interested in, preferred type of institution, and whether you want entrance coaching or hostel guidance.",
        "Contact form: name, email, phone number and your message.",
        "Chat assistant: the messages you type into the chat on the Site.",
        "Automatically: pages you visit, device and browser details, and approximate location, collected through analytics tools and cookies."
      ]
    },
    {
      "h": "What we do not ask for",
      "p": [
        "We do not ask for Aadhaar numbers, bank or card details, passwords or other sensitive identity numbers through the Site. Please do not type them into our forms or chat."
      ]
    },
    {
      "h": "How we use your information",
      "ul": [
        "To call, message or email you about your enquiry and the free consultation you asked for.",
        "To suggest suitable colleges and courses, and to guide you on entrance exams, applications, documents and admission steps.",
        "To send confirmation emails and relevant follow-ups about admissions. We may contact you by phone, WhatsApp, SMS or email.",
        "To improve the Site and to measure how well our services and advertising work."
      ]
    },
    {
      "h": "Who can see your information",
      "p": [
        "We do not sell your personal information. It may be seen by:"
      ],
      "ul": [
        "Our counsellors and telecalling team. Your enquiry is entered into our internal customer system and assigned to a staff member who will contact you.",
        "Service providers who help us run the Site, such as email delivery, hosting and analytics, under obligations to protect your data.",
        "Colleges or institutions, only when you ask us to apply on your behalf and with your knowledge.",
        "Government or legal authorities, if the law requires us to share it."
      ]
    },
    {
      "h": "Cookies and analytics",
      "p": [
        "The Site uses cookies and similar tools, including Google Analytics, Google Tag Manager and the Meta Pixel, to understand how visitors use the Site and to measure our advertising. You can block or delete cookies in your browser settings, and you can opt out of personalised ads in your Google and Meta account settings."
      ]
    },
    {
      "h": "How long we keep it",
      "p": [
        "We keep your information for as long as needed to guide your admission and to answer your enquiries, or for as long as the law requires. After that we delete it or remove details that identify you."
      ]
    },
    {
      "h": "Your rights",
      "p": [
        "You can contact us at any time to:"
      ],
      "ul": [
        "Ask what information we hold about you.",
        "Ask us to correct anything that is wrong.",
        "Ask us to delete your information, unless we must keep it by law.",
        "Ask us to stop calling or messaging you."
      ]
    },
    {
      "h": "Keeping your information safe",
      "p": [
        "We take reasonable steps to protect your information from unauthorised access, loss or misuse, including limiting access to our staff who need it. No method of sending information over the internet is completely secure, so we cannot promise absolute security."
      ]
    },
    {
      "h": "Students under 18",
      "p": [
        "Many of our students are school leavers. If you are under 18, please involve a parent or guardian when you share your details with us. If you believe a child has given us information without a parent's knowledge, contact us and we will remove it."
      ]
    },
    {
      "h": "Changes to this policy",
      "p": [
        "We may update this policy from time to time. The latest version is always on this page, with the date of the last update at the top."
      ]
    }
  ]
};

export const Route = createFileRoute("/privacy")({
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
