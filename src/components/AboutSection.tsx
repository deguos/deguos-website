import { ABOUT_PRINCIPLES, HARDWARE_SUPPORT } from '../data/deguData';

export function AboutSection() {
  return (
    <section id="about" className="min-h-[calc(100vh-140px)] bg-[#0B0E15]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-blue-400">About DeguOS</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              An operating system that stays out of your way
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Modern desktops should feel direct, calm, and fast on day one thousand—not just on
              day one. DeguOS replaces fragmented legacy daemons with a single modular stack built
              for predictable latency, strict privacy, and clean ergonomics.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <dl className="grid grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-slate-400">Release Cadence</dt>
                  <dd className="mt-1 font-medium text-white">Biannual LTS + Monthly Security</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Core License</dt>
                  <dd className="mt-1 font-medium text-white">MIT &amp; GPLv2 Open Source</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ABOUT_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                >
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1018] p-6">
              <h3 className="font-display text-base font-semibold text-white">
                Verified Hardware Matrix
              </h3>
              <div className="mt-4 divide-y divide-white/10">
                {HARDWARE_SUPPORT.map((row) => (
                  <div
                    key={row.family}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="text-sm font-medium text-slate-200 shrink-0">
                      {row.family}
                    </span>
                    <span className="text-xs text-slate-400 sm:text-right">{row.specs}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
