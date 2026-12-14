import { IMAGES } from "@/data/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";
import { ArrowRightIcon, CheckIcon, LeafIcon, ShieldIcon } from "./Icons";

const POINTS = [
  "End-to-end solar delivery — from consultation and design to installation and support.",
  "Systems sized around your real consumption, roof space and budget.",
  "Responsive customer support that stays available after commissioning.",
  "A focus on sustainable development and long-term energy independence.",
];

const STATS = [
  { value: "9", label: "Service lines" },
  { value: "3", label: "Sectors served" },
  { value: "1", label: "Dedicated team" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink-50 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-forest-200/40 blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-[2rem] border border-white shadow-soft">
                <img
                  src={IMAGES.about}
                  alt="Solar technician installing photovoltaic panels on a rooftop"
                  loading="lazy"
                  className="h-[26rem] w-full object-cover sm:h-[30rem]"
                />
              </div>

              <div className="absolute -bottom-6 -right-4 hidden w-44 overflow-hidden rounded-3xl border-4 border-ink-50 shadow-soft sm:block">
                <img
                  src={IMAGES.aboutSecondary}
                  alt="Close-up of rooftop solar panels in sunlight"
                  loading="lazy"
                  className="h-36 w-full object-cover"
                />
              </div>

              <div className="animate-float absolute -left-4 top-8 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-700 text-solar-300">
                    <LeafIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold leading-none text-forest-950">
                      Sustainable
                    </p>
                    <p className="mt-0.5 text-[0.7rem] text-ink-500">Clean energy focus</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <Eyebrow>About SHIROMANI ENERGY</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-forest-950 sm:text-4xl lg:text-[2.7rem]">
                Committed to a Cleaner,{" "}
                <span className="text-gradient">More Independent</span> Energy Future
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink-600">
                <p>
                  <strong className="text-forest-900">SHIROMANI ENERGY</strong> is a solar
                  energy company focused on delivering smart, reliable and affordable solar
                  solutions for homes and businesses. We help our customers take control of
                  their electricity costs by generating their own clean power.
                </p>
                <p>
                  Our work spans residential rooftops, commercial buildings and industrial
                  facilities. Every project begins with understanding your consumption and
                  your site, and ends with a system that is installed professionally,
                  commissioned safely and supported over the long term.
                </p>
                <p>
                  Beyond hardware, we emphasise honest guidance and dependable customer
                  support. We believe the transition to solar should be straightforward —
                  clear quotations, transparent expectations and a team that remains
                  reachable whenever you need us.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <ul className="mt-7 space-y-3">
                {POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span className="text-[0.9rem] leading-relaxed text-ink-700">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 self-start rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800"
                >
                  Work With Us
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>

                <div className="flex gap-6">
                  {STATS.map((s) => (
                    <div key={s.label} className="text-center sm:text-left">
                      <p className="font-display text-2xl font-extrabold text-forest-800">
                        {s.value}
                      </p>
                      <p className="text-[0.72rem] font-medium uppercase tracking-wider text-ink-500">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-forest-100 bg-white px-4 py-3 shadow-soft">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <ShieldIcon className="h-5 w-5" />
                </span>
                <p className="text-[0.8rem] text-ink-600">
                  Focused on quality products, careful engineering and lasting support.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
