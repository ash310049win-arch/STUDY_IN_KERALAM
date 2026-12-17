type Colleges = {
  name: string;
  location: string;
  district: string;
  website: string;
  badges: string[];
  groups: { label: string; items: string[] }[];
  note: string;
};

const colleges: Colleges[] = [
  {
    name: "S-VYASA Deemed to be University",
    location: "Panavoor, Nedumangad, Thiruvananthapuram",
    district: "Thiruvananthapuram",
    website: "https://www.svyasa.ac.in/",
    badges: ["NAAC A+", "UGC approved", "AICTE approved programmes", "Admissions open 2027-28"],
    groups: [
      {
        label: "Undergraduate",
        items: [
          "B.Tech Computer Science & Engineering",
          "B.Tech Artificial Intelligence & Machine Learning",
          "BBA - Aviation, Airport Management, Travel & Tourism (with IATA Certification)",
          "BBA - AI, Digital Marketing & Business Analytics",
          "BCA - AI, ML & Robotics",
          "B.Com - CMA",
        ],
      },
      {
        label: "Postgraduate",
        items: ["MBA - Dual Specialisation", "Master of Computer Applications (MCA)"],
      },
    ],
    note: "Programmes as listed on the university website. Ask us to confirm seats and fees for 2027-28.",
  },
  {
    name: "Mangalam College of Engineering",
    location: "Ettumanoor, Kottayam",
    district: "Kottayam",
    website: "https://www.mangalam.ac.in/",
    badges: ["NAAC A Grade", "AICTE approved", "KTU affiliated", "NBA accredited programmes"],
    groups: [
      {
        label: "B.Tech",
        items: [
          "Civil Engineering",
          "Mechanical Engineering",
          "Artificial Intelligence & Machine Learning",
          "Computer Science & Engineering",
          "Electronics & Communication Engineering",
          "Electrical & Electronics Engineering",
          "Chemical Engineering",
          "Safety & Fire Engineering",
          "Computer Science & Business Systems",
          "Electronics & Computer Engineering",
        ],
      },
      { label: "Other undergraduate", items: ["BBA", "BCA"] },
      {
        label: "Postgraduate",
        items: [
          "M.Tech Structural Engineering & Construction Management",
          "M.Tech Industrial Engineering & Management",
          "M.Tech Computer Science & Engineering",
          "M.Tech VLSI & Embedded Systems",
          "M.Tech Power Electronics & Power Systems",
          "MBA",
          "MCA",
        ],
      },
    ],
    note: "Programmes as listed on the college website. Ask us to confirm seats and fees for 2027-28.",
  },
];

export function FeaturedColleges() {
  return (
    <section id="featured-colleges" className="bg-ivory pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="eyebrow flex items-center gap-3 text-ochre">
          <span className="gold-rule" />
          Also on our list
        </p>
        <h2 className="mt-6 text-[clamp(1.9rem,3.6vw,3rem)]">
          Two more colleges to <em className="font-light italic text-ochre">consider.</em>
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {colleges.map((c) => (
            <article
              key={c.name}
              className="flex flex-col rounded-[2rem] border border-hairline border-t-4 border-t-gold bg-offwhite p-7 shadow-sm sm:p-10"
            >
              <h3 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-tight text-brown">
                {c.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.location}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {c.badges.map((b) => (
                  <li
                    key={b}
                    className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brown"
                  >
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-5">
                {c.groups.map((g) => (
                  <div key={g.label}>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{g.label}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-hairline bg-ivory px-3 py-1.5 text-xs font-semibold text-brown"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{c.note}</p>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                <a
                  href={"/book-consultation?district=" + c.district}
                  className="inline-flex items-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Enquire through Quilon
                </a>
                <a
                  href={c.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-2 border-kerala pb-0.5 text-sm font-bold text-brown transition-colors hover:text-kerala"
                >
                  Official website
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
