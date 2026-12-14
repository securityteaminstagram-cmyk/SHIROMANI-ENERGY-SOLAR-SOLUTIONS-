import { CONTACT, IMAGES } from "@/data/site";
import { Reveal } from "./Reveal";
import { Button } from "./ui";
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  LeafIcon,
  PinIcon,
  ShieldIcon,
  WhatsappIcon,
} from "./Icons";

const HERO_STATS = [
  { value: "9+", label: "Solar service lines" },
  { value: "100%", label: "Custom system design" },
  { value: "24/7", label: "Support reachable" },
];

const TRUST_POINTS = [
  "Free consultation",
  "Transparent quotations",
  "Quality components",
  "End-to-end delivery",
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-forest-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Solar panels installed on the rooftop of a home under a bright sky"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
      </div>

      {/* Decorative solar glow */}
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-solar-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-forest-400/20 blur-3xl" />

      {/* Faint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="container-x relative pt-32 pb-28 sm:pt-40 lg:pt-44 lg:pb-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Copy */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-forest-100 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-solar-400 animate-pulse-ring" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-solar-400" />
                </span>
                Solar Energy Solutions for Homes &amp; Businesses
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.15rem] font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.7rem]">
                Powering a Brighter{" "}
                <span className="relative whitespace-nowrap">
                  <span className="text-gradient-light">Future</span>
                  <svg
                    viewBox="0 0 300 16"
                    className="absolute -bottom-2 left-0 h-3 w-full text-solar-500/70"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 12C60 4 120 4 180 8s90 4 118-2"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                with Solar Energy
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-forest-100/85 sm:text-lg">
                Smart, Reliable &amp; Affordable Solar Energy Solutions for Homes and
                Businesses. From rooftop systems to industrial plants, we design,
                install and support solar that pays you back.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#contact" variant="solar" size="lg" withArrow>
                  Get Free Consultation
                </Button>
                <Button
                  href={CONTACT.whatsappUrl}
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/20"
                  shine={false}
                >
                  <WhatsappIcon className="h-5 w-5 text-[#25D366]" />
                  Chat on WhatsApp
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {TRUST_POINTS.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 text-sm font-medium text-forest-100/90"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-forest-600/60 text-solar-300">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Floating card */}
          <Reveal delay={200} className="relative hidden lg:block">
            <div className="relative mx-auto max-w-sm">
              <div className="animate-float absolute -left-6 -top-6 z-20 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl">
                <div className="flex items-center gap-2 text-white">
                  <BoltIcon className="h-4 w-4 text-solar-400" />
                  <div>
                    <p className="text-sm font-bold leading-none">Clean Energy</p>
                    <p className="text-[0.68rem] text-forest-100/80">Generated daily</p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-3 shadow-soft backdrop-blur">
                <img
                  src={IMAGES.heroSecondary}
                  alt="Contemporary homes with solar panels on the roof"
                  className="h-[26rem] w-full rounded-[1.4rem] object-cover"
                  loading="lazy"
                />
              </div>

              <div className="animate-float-slow absolute -bottom-6 -right-4 z-20 rounded-2xl border border-white/15 bg-forest-950/85 px-5 py-4 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar-400/20 text-solar-300">
                    <LeafIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-none text-white">
                      Go Solar
                    </p>
                    <p className="mt-1 text-[0.7rem] text-forest-100/80">
                      Cut your electricity bill
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats strip */}
        <Reveal delay={120}>
          <div className="mt-16 grid gap-4 rounded-3xl border border-white/12 bg-white/[0.06] p-2 backdrop-blur-xl sm:grid-cols-3 lg:mt-20">
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={
                  "flex items-center gap-4 rounded-2xl px-5 py-4 " +
                  (i > 0 ? "sm:border-l sm:border-white/10" : "")
                }
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-700/50 text-solar-300">
                  {i === 0 ? (
                    <BoltIcon className="h-5 w-5" />
                  ) : i === 1 ? (
                    <ShieldIcon className="h-5 w-5" />
                  ) : (
                    <PinIcon className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <p className="font-display text-2xl font-bold leading-none text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[0.78rem] text-forest-100/80">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Bottom scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-9 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-forest-900/70 lg:flex"
      >
        Scroll
        <ArrowRightIcon className="h-4 w-4 rotate-90" />
      </a>
    </section>
  );
}
