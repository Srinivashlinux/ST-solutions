import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Mail,
  Layers,
  Cpu,
  CheckCircle2,
  Workflow,
  Send,
  Handshake,
  MessageCircle,
} from "lucide-react";
import {
  MagneticButton,
  ContactMailSlot,
  SPRING_TACTILE,
} from "./MotionPrimitives";

interface BlueprintPreset {
  id: string;
  label: string;
  emailText: string;
  category: string;
  modules: string[];
  consultationNote: string;
  deliverable: string;
}

const PRESETS: BlueprintPreset[] = [
  {
    id: "portal",
    label: "Client Portal",
    emailText:
      "We need a custom portal where our clients can upload files, approve milestones, and see live project progress.",
    category: "Web Platform & Portal",
    modules: ["Role-Based Auth", "Live Milestone Feed", "Encrypted Vault", "Email Alerts"],
    consultationNote: "Map user roles & approval flow in 30-min call",
    deliverable: "Custom Web App + Admin Panel",
  },
  {
    id: "automation",
    label: "Ops Automation",
    emailText:
      "Our team wastes 15 hours a week copying orders from emails and spreadsheets into our warehouse system.",
    category: "Workflow Automation",
    modules: ["Email Parser", "Sheet Sync Engine", "ERP Webhook", "Error Alerts"],
    consultationNote: "Audit daily manual touchpoints & API connectors",
    deliverable: "Zero-Touch Background Pipeline",
  },
  {
    id: "ai-tool",
    label: "AI Assistant",
    emailText:
      "Build an internal AI tool trained on our company PDFs so new staff can ask questions and get instant accurate answers.",
    category: "Applied AI & Search",
    modules: ["Doc Ingestion", "Vector Search", "Citation UI", "Access Controls"],
    consultationNote: "Review document formats & privacy guardrails",
    deliverable: "Private AI Knowledge Workspace",
  },
  {
    id: "booking",
    label: "Custom Booking",
    emailText:
      "We run 6 local clinics and need one tailored booking app with SMS reminders and staff shift scheduling.",
    category: "Bespoke Operations SaaS",
    modules: ["Multi-Location Cal", "SMS Reminders", "Staff Roster", "Payment Link"],
    consultationNote: "Align booking rules, buffers & clinic hours",
    deliverable: "Tailored Multi-Clinic System",
  },
];

function inferCustomBlueprint(text: string) {
  const lower = text.toLowerCase();
  const modules: string[] = [];

  if (/(ai|gpt|chat|bot|llm|pdf|smart|summarize)/.test(lower)) {
    modules.push("AI Reasoning Layer");
  }
  if (/(pay|stripe|invoice|shop|store|checkout|ecommerce|order)/.test(lower)) {
    modules.push("Payments & Billing");
  }
  if (/(book|schedul|calendar|appoint|clinic|slot)/.test(lower)) {
    modules.push("Smart Scheduling");
  }
  if (/(automat|sync|sheet|excel|csv|email|workflow|zap)/.test(lower)) {
    modules.push("Workflow Automation");
  }
  if (/(mobile|app|ios|android|phone)/.test(lower)) {
    modules.push("Responsive App UI");
  }
  if (/(dashboard|analytic|report|track|metric|portal|client)/.test(lower)) {
    modules.push("Live Dashboard");
  }

  const defaults = ["Custom Frontend", "Tailored API", "Cloud Database", "Consultation Spec"];
  for (const d of defaults) {
    if (modules.length < 4 && !modules.includes(d)) {
      modules.push(d);
    }
  }

  return {
    category: "Custom ST Solutions Build",
    modules: modules.slice(0, 4),
    consultationNote: "Direct discovery call to refine architecture & scope",
    deliverable: "100% Bespoke Production System",
  };
}

interface HeroSectionProps {
  onStartBrief: (prefill?: { description: string; category?: string }) => void;
}

export function HeroSection({ onStartBrief }: HeroSectionProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(PRESETS[0].id);
  const [customText, setCustomText] = useState<string>("");
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  const activePreset = PRESETS.find((p) => p.id === selectedPresetId) ?? PRESETS[0];
  const isCustomMode = customText.trim().length > 0;

  const liveSpec = useMemo(() => {
    if (isCustomMode) {
      return {
        emailText: customText.trim(),
        ...inferCustomBlueprint(customText),
      };
    }
    return activePreset;
  }, [isCustomMode, customText, activePreset]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const headlineWords = [
    { text: "You", accent: false },
    { text: "describe", accent: false },
    { text: "what", accent: false },
    { text: "you", accent: false },
    { text: "need.", accent: false },
  ];

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 blueprint-dots"
    >
      {/* Interactive pointer-reactive subtle studio light */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(79, 70, 229, 0.075), transparent 65%)`,
        }}
      />

      {/* Ambient corner blueprint registration marks */}
      <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto max-w-6xl px-8 hidden lg:flex justify-between font-mono text-[10px] tracking-[0.18em] text-slate-400/80">
        <span>ST.SOLUTIONS // SPEC_01</span>
        <span>EMAIL → CONSULT → CUSTOM BUILD</span>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Narrative & Direct Actions */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#4F46E5]/20 bg-white/90 px-3.5 py-1.5 shadow-xs backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-700">
              Accepting Custom Project Briefs
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:text-[3.45rem]">
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={word.text + idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word.text}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 block bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#0F172A] bg-clip-text text-transparent"
            >
              We build it custom.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            No rigid templates. No technical jargon required. Just send{" "}
            <strong className="font-semibold text-slate-900">ST Solutions</strong> an email
            describing your idea or bottleneck — we consult with you one-on-one and engineer
            your tailored solution from scratch.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.62 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={() => onStartBrief()}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#4F46E5]/20 transition-colors hover:bg-[#4338CA] cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Draft Your Project Email</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Blank Contact Mail ID Slot */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.72 }}
            className="mt-8"
          >
            <ContactMailSlot />
            <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1">
                <Mail className="h-3 w-3 text-[#4F46E5]" />
                First contact: email only
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1">
                <Handshake className="h-3 w-3 text-[#10B981]" />
                Deal fixed
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1">
                <MessageCircle className="h-3 w-3 text-slate-600" />
                Then WhatsApp / call / video — your pick
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Interactive Live Blueprint Sandbox */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl bg-white p-5 sm:p-6 drafting-paper-shadow">
            {/* Top drafting bar */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
                <span className="ml-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                  Interactive Idea → Blueprint Preview
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                <Sparkles className="h-3 w-3" />
                LIVE
              </span>
            </div>

            {/* Interactive Preset Tabs */}
            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Try an example email or type your own need:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PRESETS.map((preset) => {
                  const active = !isCustomMode && selectedPresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setCustomText("");
                        setSelectedPresetId(preset.id);
                      }}
                      className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active ? "text-white" : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroPresetPill"
                          transition={SPRING_TACTILE}
                          className="absolute inset-0 rounded-lg bg-[#0F172A]"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Raw Email Input Box */}
            <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 transition-colors focus-within:border-[#4F46E5]/50 focus-within:bg-white">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                <span>STEP 01 // YOUR PLAIN-ENGLISH EMAIL</span>
                {isCustomMode && (
                  <button
                    type="button"
                    onClick={() => setCustomText("")}
                    className="text-[#4F46E5] hover:underline cursor-pointer"
                  >
                    Reset example
                  </button>
                )}
              </div>
              <textarea
                rows={2}
                value={isCustomMode ? customText : activePreset.emailText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type what you want us to build..."
                className="w-full resize-none bg-transparent text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            {/* Animated Connector Beam */}
            <div className="relative my-3 flex items-center justify-center">
              <div className="h-8 w-[1.5px] bg-slate-200 relative overflow-hidden">
                <motion.div
                  animate={{ y: [-24, 32] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
                  className="h-5 w-full bg-gradient-to-b from-transparent via-[#4F46E5] to-transparent"
                />
              </div>
              <span className="ml-2.5 rounded-full border border-indigo-100 bg-indigo-50/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#4F46E5]">
                ST Solutions Consultation &amp; Architecture
              </span>
            </div>

            {/* Morphing Blueprint Result Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={isCustomMode ? "custom-" + liveSpec.modules.join("-") : activePreset.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="rounded-xl border border-indigo-100/90 bg-gradient-to-br from-[#FAFAFA] via-white to-indigo-50/40 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
                      <Layers className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                        Proposed Build Scope
                      </div>
                      <div className="font-display text-sm font-bold text-slate-900">
                        {liveSpec.category}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                    {liveSpec.deliverable}
                  </span>
                </div>

                {/* Animated Architecture Modules */}
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  {liveSpec.modules.map((mod, idx) => (
                    <motion.div
                      key={mod}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05, ...SPRING_TACTILE }}
                      className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 shadow-2xs"
                    >
                      {idx % 2 === 0 ? (
                        <Cpu className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                      ) : (
                        <Workflow className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      )}
                      <span className="truncate">{mod}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Consultation Step & Action */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{liveSpec.consultationNote}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onStartBrief({
                        description: liveSpec.emailText,
                        category: liveSpec.category,
                      })
                    }
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4F46E5] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Use in Email Brief</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
