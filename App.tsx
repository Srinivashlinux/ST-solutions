import { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "./components/MotionPrimitives";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProcessSection } from "./components/ProcessSection";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import {
  EmailComposerSection,
  type ComposerPrefill,
} from "./components/EmailComposerSection";
import { FaqAndPromiseSection } from "./components/FaqAndPromiseSection";
import { Footer } from "./components/Footer";

export function App() {
  const [composerPrefill, setComposerPrefill] = useState<ComposerPrefill | null>(null);

  const scrollToComposer = useCallback(
    (prefill?: { description: string; category?: string }) => {
      if (prefill) {
        setComposerPrefill({
          description: prefill.description,
          category: prefill.category,
          timestamp: Date.now(),
        });
      }
      const el = document.getElementById("composer");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
        <ScrollProgressBar />
        <Navbar onStartBrief={() => scrollToComposer()} />
        <main>
          <HeroSection onStartBrief={scrollToComposer} />
          <ProcessSection onStartBrief={() => scrollToComposer()} />
          <CapabilitiesSection onSelectStarter={scrollToComposer} />
          <EmailComposerSection prefill={composerPrefill} />
          <FaqAndPromiseSection />
        </main>
        <Footer onStartBrief={() => scrollToComposer()} />
      </div>
    </MotionConfig>
  );
}

export default App;
