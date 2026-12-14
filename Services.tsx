import { CONTACT, SERVICES } from "@/data/site";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import { ArrowRightIcon, Icon, WhatsappIcon } from "./Icons";

function enquiryLink(title: string) {
  const text = `Hello SHIROMANI ENERGY, I would like to enquire about: ${title}. Please share details and a quotation.`;
  return `${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function Services() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Complete Solar Solutions Under{" "}
                <span className="text-gradient">One Roof</span>
              </>
            }
            description="From homes to large industrial campuses, we deliver end-to-end solar systems built around your consumption, your site and your budget."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-forest-200 hover:shadow-xl">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-forest-700 shadow-soft ring-1 ring-white/60">
                    <Icon name={service.icon} className="h-5.5 w-5.5" />
                  </span>
                  <span className="absolute bottom-4 left-4 font-display text-xs font-bold uppercase tracking-[0.2em] text-solar-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug text-forest-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-ink-600">
                    {service.blurb}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full bg-forest-50 px-2.5 py-1 text-[0.68rem] font-semibold text-forest-700"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={enquiryLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800"
                    >
                      <WhatsappIcon className="h-4 w-4" />
                      Enquire
                    </a>
                    <a
                      href="#calculator"
                      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors hover:text-forest-900"
                    >
                      Estimate savings
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>

                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-forest-600 via-emerald-500 to-solar-400 transition-transform duration-500 group-hover:scale-x-100"
                  )}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
