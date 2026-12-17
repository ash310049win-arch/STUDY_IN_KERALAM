import { createFileRoute } from "@tanstack/react-router";
import { AudiencePage, audienceHead, type AudienceConfig } from "@/components/site/AudiencePage";

const config: AudienceConfig = {
  path: "/gulf-nri-students",
  eyebrow: "For Gulf & NRI families",
  h1: "Kerala college admission guidance for Gulf and NRI parents",
  lead:
    "Living in the UAE, Saudi Arabia, Qatar, Oman, Kuwait or Bahrain? We guide Gulf and NRI parents and students through Engineering, Medical, Nursing, Arts & Science, Management and other course admissions in Kerala, with counselling by phone and video so you do not have to travel first.",
  metaTitle: "Kerala College Admission for Gulf & NRI Students | Study in Keralam",
  description:
    "Admission guidance for Gulf and NRI parents: Engineering, Nursing, Medical, Arts & Science and more in Kerala colleges. Remote counselling from UAE, Saudi, Qatar, Oman, Kuwait and Bahrain by Quilon Educational Consultancy.",
  points: [
    { t: "Counselling from abroad", d: "Phone, WhatsApp and video calls at times that suit the Gulf time zone." },
    { t: "Right college, right course", d: "Honest guidance on colleges across Kerala's 14 districts, matched to your child's marks and goals." },
    { t: "End-to-end support", d: "Entrance exams, applications, documents and admission steps, handled with you." },
  ],
  steps: [
    { t: "Share your child's details", d: "Fill the short consultation form or call us. Tell us the course, marks, budget and preferred districts." },
    { t: "Get a shortlist", d: "A counsellor suggests suitable colleges in Kerala and explains fees, eligibility and entrance requirements." },
    { t: "Check admission routes", d: "We explain the routes that may apply to NRI and Gulf-based students and the documents each college asks for. Rules differ by college and course, so we confirm them with you before you decide." },
    { t: "Apply and follow up", d: "We help with applications, document preparation and deadlines, and stay in touch until the admission is complete." },
  ],
  faqs: [
    { q: "Can we get counselling without coming to Kerala?", a: "Yes. Our counsellors speak with Gulf and NRI parents by phone, WhatsApp and video, so you can shortlist colleges before you travel." },
    { q: "Which courses do you guide for?", a: "Engineering, Medical and Allied Health, Nursing, Arts & Science, Management, Law and other courses offered by colleges in Kerala." },
    { q: "Is there a separate admission route for NRI students?", a: "Some colleges and courses have seats or conditions that apply to NRI or Gulf-based students. These rules change by institution and year, so we confirm the current position with you for each college." },
    { q: "Do you also help with hostel and stay?", a: "Yes. We can guide you on hostel and accommodation options near your chosen college." },
    { q: "How do we start?", a: "Book a free consultation on this site or call +91 94977 71392 / +91 92077 74401. We will call you back at a convenient time." },
  ],
  ctaTitle: "Plan your child's Kerala admission from the Gulf",
  ctaText: "Tell us the course and your preferred districts. A Quilon counsellor will call you at a time that suits you.",
};

export const Route = createFileRoute("/gulf-nri-students")({
  head: () => audienceHead(config),
  component: () => <AudiencePage c={config} />,
});
