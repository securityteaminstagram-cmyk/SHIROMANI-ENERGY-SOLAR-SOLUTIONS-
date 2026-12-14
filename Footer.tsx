import { CONTACT, NAV_LINKS, SERVICES } from "@/data/site";
import { Logo } from "./Logo";
import {
  ArrowRightIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsappIcon,
} from "./Icons";

const SOCIAL_LINKS = [
  {
    label: "Chat on WhatsApp",
    href: CONTACT.whatsappUrl,
    Icon: WhatsappIcon,
    hover: "hover:bg-[#25D366] hover:text-white",
    external: true,
  },
  {
    label: "SHIROMANI ENERGY on Instagram",
    href: CONTACT.instagramUrl,
    Icon: InstagramIcon,
    hover: "hover:bg-[#E1306C] hover:text-white",
    external: true,
  },
  {
    label: "SHIROMANI ENERGY on Facebook",
    href: CONTACT.facebookUrl,
    Icon: FacebookIcon,
    hover: "hover:bg-[#1877F2] hover:text-white",
    external: true,
  },
  {
    label: "Call us",
    href: CONTACT.primaryPhoneUrl,
    Icon: PhoneIcon,
    hover: "hover:bg-solar-400 hover:text-forest-950",
    external: false,
  },
  {
    label: "Open Google Maps location",
    href: CONTACT.mapsUrl,
    Icon: PinIcon,
    hover: "hover:bg-forest-500 hover:text-white",
    external: true,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-forest-100">
      {/* Top gradient hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-forest-600 via-emerald-500 to-solar-400" />

      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-forest-500/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-solar-500/10 blur-3xl" />

      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <a
              href="#home"
              aria-label={`${CONTACT.brand} — home`}
              className="inline-block"
            >
              <Logo className="h-24 w-24 sm:h-28 sm:w-28" />
            </a>
            <p className="mt-5 max-w-sm text-[0.88rem] leading-relaxed text-forest-100/75">
              SHIROMANI ENERGY delivers smart, reliable and affordable solar energy
              solutions for homes and businesses — from consultation and design through
              installation, activation and after-sales support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon, hover, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={label}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-colors ${hover}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                  >
                    <ArrowRightIcon className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                >
                  <WhatsappIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#25D366]" />
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                      WhatsApp
                    </span>
                    {CONTACT.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.primaryPhoneUrl}
                  className="flex items-start gap-3 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                >
                  <PhoneIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-400" />
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                      Primary Phone
                    </span>
                    {CONTACT.primaryPhoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.secondaryPhoneUrl}
                  className="flex items-start gap-3 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                >
                  <PhoneIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-400" />
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                      Secondary Phone
                    </span>
                    {CONTACT.secondaryPhoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailUrl}
                  className="flex items-start gap-3 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                >
                  <MailIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-400" />
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                      Email
                    </span>
                    <span className="break-all">{CONTACT.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[0.88rem] text-forest-100/75 transition-colors hover:text-solar-300"
                >
                  <PinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-400" />
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                      Location
                    </span>
                    Open in Google Maps
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[0.88rem] text-forest-100/75">
                <ClockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-400" />
                <span>
                  <span className="block text-[0.7rem] uppercase tracking-wider text-forest-200/60">
                    Hours
                  </span>
                  {CONTACT.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-center text-[0.8rem] text-forest-100/60 sm:text-left">
            © {year} {CONTACT.brand}. All rights reserved.
          </p>
          <p className="text-center text-[0.78rem] text-forest-100/50 sm:text-right">
            Solar solutions for homes, businesses &amp; industry.
          </p>
        </div>
      </div>
    </footer>
  );
}
