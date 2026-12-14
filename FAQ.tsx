import { useState } from "react";
import { CONTACT, FAQS } from "@/data/site";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import { ChevronDownIcon, WhatsappIcon } from "./Icons";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Intro */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Frequently Asked Questions"
              title={
                <>
                  Answers to Common{" "}
                  <span className="text-gradient">Solar Questions</span>
                </>
              }
              description="Everything you need to know before going solar. Still unsure about something? Our team is happy to help."
            />

            <div className="mt-8 rounded-3xl border border-forest-100 bg-forest-50/60 p-6">
              <p className="text-sm font-semibold text-forest-900">
                Still have a question?
              </p>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink-600">
                Message us on WhatsApp and we will get back to you with a clear answer.
              </p>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800"
              >
                <WhatsappIcon className="h-4.5 w-4.5" />
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Accordion */}
          <div className="space-y-3.5">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={faq.q} delay={(i % 3) * 70}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-2xl border transition-all duration-300",
                      isOpen
                        ? "border-forest-200 bg-forest-50/50 shadow-soft"
                        : "border-ink-100 bg-white hover:border-forest-200"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "text-[0.98rem] font-bold transition-colors",
                          isOpen ? "text-forest-900" : "text-forest-950"
                        )}
                      >
                        {faq.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                          isOpen
                            ? "rotate-180 bg-forest-700 text-white"
                            : "bg-ink-100 text-ink-600"
                        )}
                      >
                        <ChevronDownIcon className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      className={cn(
                        "grid transition-all duration-400 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[0.9rem] leading-relaxed text-ink-600">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
