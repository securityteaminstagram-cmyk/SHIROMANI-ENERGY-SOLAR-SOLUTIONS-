import { useState, type FormEvent, type ReactNode } from "react";
import { CONTACT, IMAGES, SERVICES } from "@/data/site";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import {
  CheckIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsappIcon,
} from "./Icons";

type FormState = {
  name: string;
  mobile: string;
  city: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", mobile: "", city: "", service: "", message: "" };

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Other / Not sure"];

const CONTACT_CARDS = [
  {
    icon: WhatsappIcon,
    label: "WhatsApp",
    value: CONTACT.whatsappDisplay,
    href: CONTACT.whatsappUrl,
    external: true,
    tone: "whatsapp" as const,
  },
  {
    icon: PhoneIcon,
    label: "Primary phone",
    value: CONTACT.primaryPhoneDisplay,
    href: CONTACT.primaryPhoneUrl,
    external: false,
    tone: "forest" as const,
  },
  {
    icon: PhoneIcon,
    label: "Secondary phone",
    value: CONTACT.secondaryPhoneDisplay,
    href: CONTACT.secondaryPhoneUrl,
    external: false,
    tone: "forest" as const,
  },
  {
    icon: MailIcon,
    label: "Email",
    value: CONTACT.email,
    href: CONTACT.emailUrl,
    external: false,
    tone: "solar" as const,
    compact: true,
  },
  {
    icon: PinIcon,
    label: "Visit / Location",
    value: "Google Maps",
    href: CONTACT.mapsUrl,
    external: true,
    tone: "solar" as const,
  },
  {
    icon: ClockIcon,
    label: "Working hours",
    value: CONTACT.hours,
    href: null,
    external: false,
    tone: "neutral" as const,
    compact: true,
  },
];

const toneStyles: Record<string, string> = {
  whatsapp: "bg-[#25D366]/12 text-[#128C4A]",
  forest: "bg-forest-100 text-forest-700",
  solar: "bg-solar-400/20 text-solar-700",
  neutral: "bg-ink-100 text-ink-600",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (values: FormState): Errors => {
    const next: Errors = {};
    if (!values.name.trim() || values.name.trim().length < 2)
      next.name = "Please enter your full name.";
    if (!values.mobile.trim()) next.mobile = "Please enter your mobile number.";
    else {
      const digits = values.mobile.replace(/\D/g, "").replace(/^91/, "");
      if (!/^[6-9]\d{9}$/.test(digits))
        next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!values.city.trim()) next.city = "Please enter your city.";
    if (!values.service) next.service = "Please select a service.";
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    // No backend is configured for this static build — we do NOT fake a send.
    setSubmitted(true);
  };

  const whatsappMessage = [
    "Hello SHIROMANI ENERGY, I would like a free solar consultation.",
    `Name: ${form.name}`,
    `Mobile: ${form.mobile}`,
    `City: ${form.city}`,
    `Service: ${form.service}`,
    form.message ? `Message: ${form.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-50 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-forest-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-solar-200/40 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title={
              <>
                Let's Power Your Roof with{" "}
                <span className="text-gradient">Solar</span>
              </>
            }
            description="Request a free consultation, ask a question or book a site visit. Reach us directly on WhatsApp or by phone — we respond quickly."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Left: contact info */}
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {CONTACT_CARDS.map((card) => {
                const IconCmp = card.icon;
                const inner = (
                  <div className="group flex h-full items-start gap-3.5 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-200">
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                        toneStyles[card.tone]
                      )}
                    >
                      <IconCmp className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-ink-500">
                        {card.label}
                      </p>
                      <p
                        className={cn(
                          "mt-1 font-bold text-forest-950",
                          card.compact
                            ? "break-words text-[0.82rem] leading-snug"
                            : "truncate text-[0.95rem]"
                        )}
                      >
                        <CardValue value={card.value} />
                      </p>
                    </div>
                  </div>
                );

                return card.href ? (
                  <a
                    key={card.label}
                    href={card.href}
                    {...(card.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block h-full"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={card.label} className="h-full">
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Social profiles */}
            <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
              <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-ink-500">
                Follow Us
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-300 hover:bg-forest-50"
                >
                  <InstagramIcon className="h-5 w-5 text-[#E1306C]" />
                  Instagram
                </a>
                <a
                  href={CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-300 hover:bg-forest-50"
                >
                  <FacebookIcon className="h-5 w-5 text-[#1877F2]" />
                  Facebook
                </a>
              </div>
            </div>

            {/* Map CTA */}
            <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft">
              <div className="relative h-44 bg-forest-950">
                <img
                  src={IMAGES.mapBand}
                  alt="Aerial view of a solar panel farm"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-solar-400 text-forest-950">
                    <PinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">Find us on Google Maps</p>
                    <p className="text-[0.75rem] text-forest-100/80">
                      Get directions to our location
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-forest-700 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
              >
                <PinIcon className="h-4.5 w-4.5" />
                Open Google Maps Location
              </a>
            </div>

            {/* Quick response note */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-forest-100 bg-forest-50/70 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                <ClockIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-ink-500">
                  Quick Response
                </p>
                <p className="text-[0.88rem] font-semibold text-forest-900">
                  WhatsApp messages usually answered within a few hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8"
            >
              <h3 className="text-lg font-bold text-forest-950">
                Request a Free Consultation
              </h3>
              <p className="mt-1 text-[0.85rem] text-ink-500">
                Fill in your details and our team will get back to you.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field
                  label="Name"
                  id="name"
                  error={errors.name}
                  required
                >
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    className={inputClass(!!errors.name)}
                  />
                </Field>

                <Field label="Mobile Number" id="mobile" error={errors.mobile} required>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.mobile}
                    onChange={(e) => update("mobile", e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={!!errors.mobile}
                    className={inputClass(!!errors.mobile)}
                  />
                </Field>

                <Field label="City" id="city" error={errors.city} required>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="Your city"
                    aria-invalid={!!errors.city}
                    className={inputClass(!!errors.city)}
                  />
                </Field>

                <Field
                  label="Service Required"
                  id="service"
                  error={errors.service}
                  required
                >
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    aria-invalid={!!errors.service}
                    className={cn(inputClass(!!errors.service), "appearance-none pr-9")}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Message" id="message" className="sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Tell us about your requirement (optional)"
                    className={cn(inputClass(false), "resize-none")}
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800 sm:w-auto"
              >
                Submit Request
              </button>

              {/* Backend notice / next steps */}
              <div aria-live="polite" className="mt-6">
                {submitted && (
                  <div className="rounded-2xl border border-solar-300/60 bg-solar-100/60 p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-solar-400 text-forest-950">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-forest-950">
                          Your details are validated — but no backend is connected
                        </p>
                        <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-700">
                          This website is a static build, so form submissions are{" "}
                          <strong>not</strong> sent to a server. To receive enquiries by
                          email or in a dashboard, connect a form backend (for example a
                          serverless function or a form service) to this form. Until then,
                          please use one of the working options below.
                        </p>

                        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                          <a
                            href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(
                              whatsappMessage
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                          >
                            <WhatsappIcon className="h-4.5 w-4.5" />
                            Send via WhatsApp
                          </a>
                          <a
                            href={CONTACT.primaryPhoneUrl}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-200 bg-white px-5 py-3 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-50"
                          >
                            <PhoneIcon className="h-4.5 w-4.5" />
                            Call Instead
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Lets long email addresses wrap after the "@" instead of mid-word. */
function CardValue({ value }: { value: string }) {
  const at = value.indexOf("@");
  if (at === -1) return <>{value}</>;
  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </>
  );
}

function Field({
  label,
  id,
  error,
  required,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.8rem] font-semibold text-forest-900">
        {label}
        {required && <span className="ml-0.5 text-solar-600">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.75rem] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-ink-400 transition-colors focus:outline-none focus:ring-2",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-ink-200 focus:border-forest-500 focus:ring-forest-100"
  );
}
