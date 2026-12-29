import {
  ABOUT_FACTS,
  ABOUT_FAQS,
  ABOUT_META_SUMMARY,
  ABOUT_SECTIONS,
} from '../data/deguData';

export function AboutSection() {
  return (
    <section id="about" className="min-h-[calc(100vh-140px)] bg-[#0B0E15]">
      <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
        <article>
          <header>
            <p className="text-xs font-medium tracking-wide text-blue-400">
              About DeguOS · Future-based: United Islamic Khilafat (UIK) · Today-based: Kasur,Pakistan
            </p>
            <h1
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              About DeguOS: Privacy, Independence &amp; Our Global Mission
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {ABOUT_META_SUMMARY}
            </p>
          </header>

          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#0D1018] p-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium text-slate-400">{fact.label}</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 space-y-6">
            {ABOUT_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={`about-${section.id}`}
                aria-labelledby={`about-heading-${section.id}`}
                className="rounded-2xl border border-white/10 bg-[#0D1018] p-6 sm:p-7"
              >
                <h2
                  id={`about-heading-${section.id}`}
                  className="font-display text-xl font-semibold text-white sm:text-2xl"
                >
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {section.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section
            id="about-faq"
            aria-labelledby="about-faq-heading"
            className="mt-10 rounded-2xl border border-white/10 bg-[#0D1018] p-6 sm:p-7"
          >
            <h2
              id="about-faq-heading"
              className="font-display text-xl font-semibold text-white sm:text-2xl"
            >
              Frequently Asked Questions About DeguOS
            </h2>
            <dl className="mt-5 divide-y divide-white/10">
              {ABOUT_FAQS.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <dt className="font-display text-base font-medium text-white">{faq.question}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </div>
    </section>
  );
}
