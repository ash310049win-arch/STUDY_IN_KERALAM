const TEST_URL =
  "https://site.quilonconsultancy.in/riasec-2026-premium-career-test/";

export function CareerTestBanner() {
  return (
    <section id="career-test" className="bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-brown px-8 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <div className="max-w-xl">
            <span className="eyebrow flex items-center gap-3 text-gold">
              <span className="gold-rule" />
              Career Test
            </span>
            <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.3rem)] text-offwhite">
              Not sure which course suits you?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-offwhite/75 sm:text-base">
              Take our RIASEC 2026 career interest test and find the courses
              that match your strengths before you choose a college.
            </p>
          </div>
          <a
            href={TEST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Take the Career Test
          </a>
        </div>
      </div>
    </section>
  );
}

export function CareerTestCard() {
  return (
    <div className="flex flex-col items-start gap-5 rounded-2xl border border-gold/40 bg-brown px-6 py-6 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div className="max-w-md">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">RIASEC Career Test</p>
        <p className="mt-1 font-display text-lg font-extrabold text-ivory">Not sure which course suits you?</p>
        <p className="mt-1 text-sm leading-relaxed text-offwhite/75">
          Take our RIASEC 2026 career interest test and match your strengths to the right course before you choose a college.
        </p>
      </div>
      <a
        href={TEST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
      >
        Take the Career Test
      </a>
    </div>
  );
}
