import { CONTACT, IMAGES } from "@/data/site";
import { Reveal } from "./Reveal";
import { PhoneIcon, WhatsappIcon } from "./Icons";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-16 sm:py-20">
      <div className="absolute inset-0">
        <img
          src={IMAGES.cta}
          alt="Solar farm and wind turbines at sunrise"
          loading="lazy"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-forest-900/70" />
      </div>
      <div className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-solar-500/20 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-forest-100 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-solar-400" />
                Start Your Solar Journey
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-[1.1] text-white sm:text-4xl">
                Ready to Switch to{" "}
                <span className="text-gradient-light">Clean, Affordable Solar?</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-100/85">
                Book a free consultation and let us assess your site, size your system and
                estimate your savings — with no obligation.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-solar-400 px-7 py-4 text-sm font-bold text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-solar-300"
              >
                Get Free Consultation
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/20"
              >
                <WhatsappIcon className="h-5 w-5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href={CONTACT.primaryPhoneUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/20"
              >
                <PhoneIcon className="h-5 w-5" />
                Call
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
