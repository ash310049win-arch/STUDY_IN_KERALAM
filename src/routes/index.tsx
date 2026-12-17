import { createFileRoute, Link } from "@tanstack/react-router";

import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { PartnerInstitutions } from "@/components/site/PartnerInstitutions";
import { FeaturedColleges } from "@/components/site/FeaturedColleges";
import { DistrictMap } from "@/components/site/DistrictMap";
import { Proof } from "@/components/site/Proof";
import { FinalCta } from "@/components/site/FinalCta";
import { CareerTestBanner } from "@/components/site/CareerTestBanner";
import { Footer } from "@/components/site/Footer";

const title = "Study in Kerala 2027-28 | Admission Guidance for Kerala Colleges";
const description =
  "Free counselling for Kerala college admissions 2027-28: entrance exams, seat matching, documents. For students in Kerala, across India and abroad, incl. Gulf and NRI.";
const url = "https://www.studyinkeralam.in/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <main>
        <Hero />
        <WhyUs />
        <Process />
        <PartnerInstitutions />
        <FeaturedColleges />
        <section className="bg-ivory pb-20 sm:pb-24">
          <div className="mx-auto grid max-w-[1320px] gap-5 px-5 sm:px-8 md:grid-cols-3">
            <Link
              to="/gulf-nri-students"
              className="rounded-[2rem] border border-hairline border-t-4 border-t-gold bg-offwhite p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              <p className="eyebrow text-ochre">Gulf &amp; NRI families</p>
              <h2 className="mt-3 text-2xl">Kerala admission guidance for parents in the Gulf</h2>
              <p className="mt-3 text-sm leading-relaxed">Counselling by phone and video, so you can plan before you travel.</p>
              <span className="mt-5 inline-block text-sm font-bold text-brown">Read more &rarr;</span>
            </Link>
            <Link
              to="/other-state-students"
              className="rounded-[2rem] border border-hairline border-t-4 border-t-gold bg-offwhite p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              <p className="eyebrow text-ochre">Students from other states</p>
              <h2 className="mt-3 text-2xl">Study in Kerala from anywhere in India</h2>
              <p className="mt-3 text-sm leading-relaxed">Colleges, eligibility, documents and hostels, explained step by step.</p>
              <span className="mt-5 inline-block text-sm font-bold text-brown">Read more &rarr;</span>
            </Link>
            <a
              href="https://quilonconsultancy.in"
              target="_blank"
              rel="noopener"
              className="rounded-[2rem] border border-hairline border-t-4 border-t-gold bg-offwhite p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              <p className="eyebrow text-ochre">Study abroad</p>
              <h2 className="mt-3 text-2xl">Want to study abroad?</h2>
              <p className="mt-3 text-sm leading-relaxed">If you wish to study abroad, click this link for counselling from Quilon Educational Consultancy.</p>
              <span className="mt-5 inline-block text-sm font-bold text-brown">Visit Quilon Consultancy &rarr;</span>
            </a>
          </div>
        </section>
        <DistrictMap />
        <Proof />
        <CareerTestBanner />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
