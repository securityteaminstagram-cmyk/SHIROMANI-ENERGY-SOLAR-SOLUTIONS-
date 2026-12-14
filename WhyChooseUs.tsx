import { BENEFITS, CONTACT } from "@/data/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";
import { ArrowRightIcon, Icon, WhatsappIcon } from "./Icons";

const ASSURANCES = [
  "No hidden charges",
  "Site-specific design",
  "Quality components",
  "Documented handover",
];

export function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-20 sm:py-24 lg:py-28">
      {/* Backgrounds */}
      <div className="absolute inset-0 grid-lines opacity-[0.04]" />
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-forest-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-solar-500/12 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow tone="light">Why Choose Us</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.7rem]">
                A Solar Partner You Can{" "}
                <span className="text-gradient-light">Rely On</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-forest-100/85">
                We combine quality products, careful engineering and responsive
                support so your solar investment performs the way it should — day
                after day, year after year.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {ASSURANCES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-forest-100/90"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-solar-400/20 text-solar-300">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12.5 4.5 4.5L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-solar-400 px-6 py-3.5 text-sm font-bold text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-solar-300"
                >
                  <WhatsappIcon className="h-5 w-5" />
                  Talk to an Expert
                </a>
                <a
                  href="#calculator"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20"
                >
                  Estimate Savings
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: benefits grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit, i) => (
              <Reveal key={benefit.title} delay={(i % 2) * 90}>
                <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-400 hover:-translate-y-1 hover:border-solar-400/40 hover:bg-white/[0.09]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-700 to-forest-900 text-solar-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                    <Icon name={benefit.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-forest-100/75">
                    {benefit.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
