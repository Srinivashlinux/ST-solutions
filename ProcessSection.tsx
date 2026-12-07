import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageSquareText,
  Rocket,
  CheckCircle2,
  Clock,
  FileCode2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Reveal, SPRING_TACTILE } from "./MotionPrimitives";

interface StepItem {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  badge: string;
  icon: typeof Mail;
  highlights: string[];
  artifactTitle: string;
  artifactSubtitle: string;
}

const STEPS: StepItem[] = [
  {
    id: "email",
    num: "01",
    title: "Send Us One Email",
    shortDesc:
      "Describe what you need in plain everyday language. Share your goals, pain points, or rough napkin sketch.",
    badge: "Zero forms or sales decks",
    icon: Mail,
    highlights: [
      "No technical specification required",
      "Bullet points, rough ideas, or voice-to-text notes are welcome",
      "Direct inbox — read personally by ST Solutions builders",
    ],
    artifactTitle: "Sample Plain-English Email We Love Receiving",
    artifactSubtitle: "No buzzwords required — clarity beats formality.",
  },
  {
    id: "consult",
    num: "02",
    title: "We Consult & Architect",
    shortDesc:
      "We reply promptly, schedule a focused discovery call, ask the sharp questions, and map your custom blueprint.",
    badge: "Direct to engineers",
    icon: MessageSquareText,
    highlights: [
      "1-on-1 consultation tailored to your actual workflow",
      "Clear visual architecture plan before writing a single line of code",
      "Honest timeline, milestones, and transparent custom build quote",
      "Deal fixed? We switch to WhatsApp, phone, or video — your choice",
    ],
    artifactTitle: "Inside Your ST Solutions Consultation Blueprint",
    artifactSubtitle: "Every decision documented so there are zero surprises.",
  },
  {
    id: "build",
    num: "03",
    title: "We Build It Custom",
    shortDesc:
      "We engineer your solution from the ground up with live interactive previews every step until launch day.",
    badge: "100% custom & owned by you",
    icon: Rocket,
    highlights: [
      "Weekly clickable staging previews so you steer the product",
      "Clean, scalable, modern codebase tailored exclusively to you",
      "Full deployment, onboarding walkthrough, and post-launch support",
    ],
    artifactTitle: "Live Custom Build Milestone Tracker",
    artifactSubtitle: "Transparent progress from first commit to launch.",
  },
];

export function ProcessSection({ onStartBrief }: { onStartBrief: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = STEPS[activeIndex];

  return (
    <section
      id="how-it-works"
      className="relative border-t border-slate-200/80 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
                // THE PROCESS
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                One email starts the entire custom build.
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                We removed every barrier between having an idea and holding a finished custom
                product. Click each stage to inspect how ST Solutions works.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400">
              STAGE 0{activeIndex + 1} / 03
            </div>
          </div>
        </Reveal>

        {/* 3-Step Interactive Selector Cards */}
        <div className="relative mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Desktop Animated Signal Line */}
          <div className="pointer-events-none absolute top-11 left-[16%] right-[16%] hidden md:block h-[2px] bg-slate-100">
            <motion.div
              className="h-full bg-gradient-to-r from-[#4F46E5] to-[#10B981]"
              initial={false}
              animate={{
                width: activeIndex === 0 ? "0%" : activeIndex === 1 ? "50%" : "100%",
              }}
              transition={SPRING_TACTILE}
            />
          </div>

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <motion.button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                whileHover={{ y: -4 }}
                transition={SPRING_TACTILE}
                className={`relative flex flex-col items-start rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-[#4F46E5]/50 bg-[#FAFAFA] shadow-md shadow-[#4F46E5]/5"
                    : "border-slate-200/90 bg-white hover:border-slate-300"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeStepGlow"
                    transition={SPRING_TACTILE}
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[#4F46E5]/20"
                  />
                )}

                <div className="relative z-10 flex w-full items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25"
                        : isCompleted
                        ? "bg-emerald-50 text-[#10B981]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? "text-[#4F46E5]" : "text-slate-400"
                    }`}
                  >
                    STEP {step.num}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.shortDesc}
                </p>

                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-600 border border-slate-200/80">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-[#10B981]" : "bg-slate-300"
                    }`}
                  />
                  {step.badge}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Stage Deep-Dive Panel */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-6 sm:p-8 blueprint-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center"
            >
              {/* Left Narrative Bullets */}
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
                  INSIDE STEP {activeStep.num}
                </div>
                <h4 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                  {activeStep.artifactTitle}
                </h4>
                <p className="mt-1.5 text-sm text-slate-600">
                  {activeStep.artifactSubtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeStep.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onStartBrief}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4F46E5] cursor-pointer"
                  >
                    <span>Start Step 01 Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {activeIndex < 2 && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex((i) => (i + 1) % 3)}
                      className="font-mono text-xs font-medium text-slate-500 hover:text-[#4F46E5] transition-colors cursor-pointer"
                    >
                      Next Stage →
                    </button>
                  )}
                </div>
              </div>

              {/* Right Interactive Artifact Card */}
              <div className="lg:col-span-7">
                {activeStep.id === "email" && (
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 font-mono text-xs text-slate-400">
                      <span>NEW MESSAGE</span>
                      <span className="text-[#10B981]">Plain English Approved ✓</span>
                    </div>
                    <div className="mt-3 space-y-2 border-b border-slate-100 pb-3 text-xs">
                      <div className="flex gap-2">
                        <span className="w-16 font-mono text-slate-400">TO:</span>
                        <span className="font-mono text-slate-700">ST Solutions Contact Mail ID</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="w-16 font-mono text-slate-400">SUBJECT:</span>
                        <span className="font-medium text-slate-800">
                          Need a custom inventory &amp; supplier tracker for our store
                        </span>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      &ldquo;Hey ST Solutions team — we run 3 wholesale locations and keep losing
                      track of stock across spreadsheets. We want one clean custom web tool where
                      managers scan deliveries and get low-stock alerts automatically. Can we talk
                      through how to build this?&rdquo;
                    </p>
                  </div>
                )}

                {activeStep.id === "consult" && (
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="font-mono text-xs font-semibold text-slate-800">
                        ST SOLUTIONS // CONSULTATION DELIVERABLE
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#4F46E5]">
                        <Clock className="h-3 w-3" /> Free Discovery Call
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          label: "01. Workflow Audit",
                          desc: "We map exact user journeys & remove friction.",
                        },
                        {
                          label: "02. System Blueprint",
                          desc: "Clear architecture, screens & integration map.",
                        },
                        {
                          label: "03. Fixed Proposal",
                          desc: "Milestone schedule & transparent build pricing.",
                        },
                      ].map((box) => (
                        <div
                          key={box.label}
                          className="rounded-lg border border-slate-100 bg-slate-50/80 p-3.5"
                        >
                          <div className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                            {box.label}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {box.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeStep.id === "build" && (
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="font-mono text-xs font-semibold text-slate-800">
                        CUSTOM BUILD PIPELINE
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#10B981]">
                        <ShieldCheck className="h-3.5 w-3.5" /> Full IP Ownership
                      </span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        {
                          phase: "Sprint 01 — Interactive Prototype",
                          status: "Completed",
                          progress: 100,
                        },
                        {
                          phase: "Sprint 02 — Core Logic & Integrations",
                          status: "Live Preview Ready",
                          progress: 78,
                        },
                        {
                          phase: "Sprint 03 — QA, Launch & Handover",
                          status: "Scheduled",
                          progress: 35,
                        },
                      ].map((row, idx) => (
                        <div key={row.phase} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 font-medium text-slate-800">
                              <FileCode2 className="h-3.5 w-3.5 text-[#4F46E5]" />
                              {row.phase}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500">
                              {row.status}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${row.progress}%` }}
                              transition={{ duration: 0.7, delay: idx * 0.12 }}
                              className={`h-full rounded-full ${
                                idx === 0
                                  ? "bg-[#10B981]"
                                  : idx === 1
                                  ? "bg-[#4F46E5]"
                                  : "bg-slate-400"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
