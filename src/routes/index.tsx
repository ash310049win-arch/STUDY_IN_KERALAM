import { createFileRoute } from "@tanstack/react-router";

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
        <DistrictMap />
        <Proof />
        <CareerTestBanner />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
