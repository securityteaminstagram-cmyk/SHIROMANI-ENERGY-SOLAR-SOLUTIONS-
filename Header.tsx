import { useEffect, useState } from "react";
import { CONTACT, NAV_LINKS } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrollProgress";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";
import { Button } from "./ui";
import {
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  WhatsappIcon,
} from "./Icons";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export function Header() {
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  // Lock scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-ink-100 bg-white/90 shadow-soft backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {/* Utility bar */}
      <div
        className={cn(
          "hidden overflow-hidden bg-forest-950 text-forest-100 transition-all duration-300 lg:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        )}
      >
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.78rem]">
          <div className="flex items-center gap-5">
            <a
              href={CONTACT.primaryPhoneUrl}
              className="inline-flex items-center gap-2 transition-colors hover:text-solar-400"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {CONTACT.primaryPhoneDisplay}
            </a>
            <a
              href={CONTACT.secondaryPhoneUrl}
              className="inline-flex items-center gap-2 transition-colors hover:text-solar-400"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {CONTACT.secondaryPhoneDisplay}
            </a>
            <a
              href={CONTACT.emailUrl}
              className="inline-flex items-center gap-2 transition-colors hover:text-solar-400"
            >
              <MailIcon className="h-3.5 w-3.5" />
              {CONTACT.email}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-forest-200/80">{CONTACT.hours}</span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SHIROMANI ENERGY on Instagram"
              className="inline-flex items-center transition-colors hover:text-solar-400"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SHIROMANI ENERGY on Facebook"
              className="inline-flex items-center transition-colors hover:text-solar-400"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="container-x">
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <a href="#home" aria-label={`${CONTACT.brand} — home`} className="shrink-0">
            <Logo className="sm:h-15 sm:w-15" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.83rem] font-semibold transition-colors xl:px-4",
                    solid
                      ? isActive
                        ? "text-forest-800"
                        : "text-ink-600 hover:text-forest-800"
                      : isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-solar-500 transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden items-center gap-2 rounded-full px-4 py-2.5 text-[0.83rem] font-semibold transition-all sm:inline-flex",
                solid
                  ? "bg-forest-700 text-white hover:bg-forest-800"
                  : "bg-white/15 text-white ring-1 ring-white/30 backdrop-blur hover:bg-white/25"
              )}
            >
              <WhatsappIcon className="h-4 w-4" />
              WhatsApp
            </a>

            <Button
              href={CONTACT.primaryPhoneUrl}
              variant="solar"
              size="sm"
              className="hidden md:inline-flex"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Now
            </Button>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
                solid
                  ? "bg-forest-50 text-forest-800 hover:bg-forest-100"
                  : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/25"
              )}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[4.5rem] z-40 origin-top overflow-y-auto border-t border-ink-100 bg-white/97 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto max-h-[calc(100dvh-4.5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <nav className="container-x flex flex-col gap-1 py-6" aria-label="Mobile">
          {NAV_LINKS.map((link, i) => {
            const id = link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-all duration-300",
                  active === id
                    ? "bg-forest-50 text-forest-800"
                    : "text-ink-700 hover:bg-ink-50",
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                )}
              >
                {link.label}
                <span className="text-solar-500">→</span>
              </a>
            );
          })}

          <div className="mt-4 grid gap-3 border-t border-ink-100 pt-5">
            <Button
              href={CONTACT.whatsappUrl}
              variant="primary"
              size="lg"
              className="w-full"
            >
              <WhatsappIcon className="h-5 w-5" />
              Chat on WhatsApp
            </Button>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                href={CONTACT.primaryPhoneUrl}
                variant="outline"
                size="lg"
                className="w-full"
              >
                <PhoneIcon className="h-5 w-5" />
                {CONTACT.primaryPhoneDisplay}
              </Button>
              <Button
                href={CONTACT.secondaryPhoneUrl}
                variant="outline"
                size="lg"
                className="w-full"
              >
                <PhoneIcon className="h-5 w-5" />
                {CONTACT.secondaryPhoneDisplay}
              </Button>
            </div>

            <a
              href={CONTACT.emailUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-200 px-5 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-forest-300 hover:text-forest-800"
            >
              <MailIcon className="h-4.5 w-4.5" />
              {CONTACT.email}
            </a>

            <div className="flex items-center justify-center gap-3 pt-1">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SHIROMANI ENERGY on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-forest-300 hover:text-forest-700"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SHIROMANI ENERGY on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-forest-300 hover:text-forest-700"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
