import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Users, Layers, ShieldCheck } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Users,
    title: "Direct to Builders",
    desc: "When you email ST Solutions, you consult directly with the engineers designing and shipping your project — never lost in translation.",
  },
  {
    icon: Layers,
    title: "Zero Templates",
    desc: "We don't force your workflow into someone else's software. Every screen, automation, and database is tailored around how you actually work.",
  },
  {
    icon: ShieldCheck,
    title: "100% Ownership",
    desc: "Once built and delivered, your custom product, codebase, and architecture belong completely to you with full documentation.",
  },
];

const FAQS = [
  {
    q: "Do I need technical documentation before sending an email?",
    a: "Not at all. Most clients send us a single paragraph describing a business problem, a rough idea, or a manual task they want automated. During our free consultation, we translate your plain-English needs into a clear technical blueprint together.",
  },
  {
    q: "Can I just call or message on WhatsApp instead of emailing?",
    a: "For every new project, first contact must happen through our email inbox — it gives us the chance to read your brief carefully and route you straight to the right builder. Once the consultation is done and the deal is fixed, we'll happily move the conversation to WhatsApp, a phone call, Google Meet, or any platform that suits you best.",
  },
  {
    q: "What happens right after I email ST Solutions?",
    a: "We read your description carefully, reply directly with initial thoughts and any clarifying questions, and schedule a focused consultation call. After the call, you receive a tailored architecture plan, clear milestones, and a transparent quote.",
  },
  {
    q: "Can you build small focused tools as well as full platforms?",
    a: "Yes. Whether you need a lightweight internal automation that saves your team 10 hours a week, an AI document assistant, or a full-scale customer-facing web application, we scope the build strictly to what creates real value for you.",
  },
  {
    q: "How involved am I during the custom build?",
    a: "As involved as you want to be. We share live clickable staging previews regularly so you can test features, give feedback early, and watch your exact vision take shape before launch.",
  },
];

export function FaqAndPromiseSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32 blueprint-dots">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* 3-Pillar Craftsmanship Row */}
        <Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
              // QUESTIONS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
              Clear answers before you hit send.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Still wondering if your idea is a fit for ST Solutions? Send us a two-sentence email
              anyway — we&apos;re always glad to consult honestly.
            </p>
          </Reveal>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#0F172A]">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        isOpen
                          ? "bg-[#4F46E5] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="border-t border-slate-100 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
