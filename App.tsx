import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Calculator } from "@/components/Calculator";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={
        "fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-forest-200 bg-white text-forest-800 shadow-soft transition-all duration-400 hover:bg-forest-50 sm:bottom-7 sm:left-7 " +
        (show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")
      }
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-700 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Calculator />
        <CtaBand />
        <Projects />
        <About />
        <HowItWorks />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}
