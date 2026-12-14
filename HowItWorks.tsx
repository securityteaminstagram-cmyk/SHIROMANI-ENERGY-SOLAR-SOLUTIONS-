import { PROCESS_STEPS } from "@/data/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";

export function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 grid-lines opacity-[0.05]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-forest-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-solar-500/10 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow tone="light">How It Works</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.7rem]">
              From First Call to{" "}
              <span className="text-gradient-light">Clean Power</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-forest-100/85">
              A simple, transparent six-step process that takes you from curiosity to a
              working solar system — with support at every stage.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* Connector line (desktop) */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-solar-500/40 to-transparent lg:block" />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step.step} delay={(i % 3) * 100}>
                <div className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-400 hover:-translate-y-1.5 hover:border-solar-400/40 hover:bg-white/[0.09]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-extrabold text-solar-400/90 transition-transform duration-300 group-hover:scale-105">
                      {step.step}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700/70 text-solar-300 ring-1 ring-white/10">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-forest-100/75">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
