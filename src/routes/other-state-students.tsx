import { createFileRoute } from "@tanstack/react-router";
import { AudiencePage, audienceHead, type AudienceConfig } from "@/components/site/AudiencePage";

const config: AudienceConfig = {
  path: "/other-state-students",
  eyebrow: "For students from other states",
  h1: "Study in Kerala: admission guidance for students from other states",
  lead:
    "From Tamil Nadu, Karnataka, Maharashtra, Delhi or anywhere in India? We help students from other states find the right college in Kerala across Engineering, Nursing, Medical and Allied Health, Arts & Science, Management and more, and guide you through every admission step.",
  metaTitle: "Study in Kerala for Students from Other States | Study in Keralam",
  description:
    "Admission guidance for students from other Indian states who want to study in Kerala: Engineering, Nursing, Arts & Science, Management and more. Free counselling by Quilon Educational Consultancy.",
  points: [
    { t: "Colleges across 14 districts", d: "Compare colleges in Thiruvananthapuram, Kochi, Kozhikode, Kottayam and every other district." },
    { t: "Clear eligibility guidance", d: "We explain entrance exams, marks and documents needed for students coming from outside Kerala." },
    { t: "Stay and hostel help", d: "Guidance on hostels and accommodation so you settle in comfortably." },
  ],
  steps: [
    { t: "Tell us your plan", d: "Share your state, marks, course and budget through the consultation form or a call." },
    { t: "Get matched with colleges", d: "A counsellor suggests Kerala colleges that fit your course and profile and explains fees and eligibility." },
    { t: "Prepare the documents", d: "We list the certificates and transfer or migration papers each college asks for, so nothing is missed." },
    { t: "Apply and settle in", d: "We help with applications and deadlines, and guide you on hostel and living in Kerala." },
  ],
  faqs: [
    { q: "Can students from other states take admission in Kerala colleges?", a: "Yes. Many colleges in Kerala admit students from other states. Eligibility, entrance exams and seat availability depend on the college and course, and we confirm these for you." },
    { q: "Which courses can I study?", a: "Engineering, Nursing, Medical and Allied Health, Arts & Science, Management, Law and many more, across colleges in all 14 districts of Kerala." },
    { q: "Do I need to know Malayalam?", a: "Classes at most colleges are in English. Day-to-day Malayalam helps, but is not usually required for admission." },
    { q: "Will you help with hostel and accommodation?", a: "Yes. We guide you on hostels and stay options near your chosen college." },
    { q: "How do I get started?", a: "Book a free consultation on this site or call +91 94977 71392 / +91 92077 74401. A counsellor will call you back." },
  ],
  ctaTitle: "Start your Kerala college journey",
  ctaText: "Tell us your state, course and marks. A Quilon counsellor will guide you to the right college.",
};

export const Route = createFileRoute("/other-state-students")({
  head: () => audienceHead(config),
  component: () => <AudiencePage c={config} />,
});
