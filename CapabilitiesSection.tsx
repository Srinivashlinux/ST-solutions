import { motion } from "framer-motion";
import {
  Globe,
  Bot,
  Workflow,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, SPRING_TACTILE } from "./MotionPrimitives";

interface Capability {
  id: string;
  title: string;
  tag: string;
  description: string;
  icon: typeof Globe;
  starterPrompt: string;
  accent: string;
  span?: string;
}

const CAPABILITIES: Capability[] = [
  {
    id: "web-apps",
    title: "Bespoke Web Apps & SaaS",
    tag: "FULL-STACK",
    description:
      "Customer-facing platforms, interactive web applications, and startup MVPs engineered cleanly to match your exact product vision.",
    icon: Globe,
    starterPrompt:
      "Hi ST Solutions, we want to build a custom web application for our users. Here is what it needs to do:\n\n- ",
    accent: "text-[#4F46E5] bg-indigo-50",
    span: "md:col-span-2",
  },
  {
    id: "automation",
    title: "Workflow & Ops Automation",
    tag: "SYSTEMS",
    description:
      "Eliminate repetitive copy-pasting. We connect your emails, spreadsheets, CRMs, and APIs into silent background automations.",
    icon: Workflow,
    starterPrompt:
      "Hi ST Solutions, we want to automate a manual workflow our team currently handles every week:\n\n- ",
    accent: "text-emerald-700 bg-emerald-50",
  },
  {
    id: "ai-tools",
    title: "Custom AI Tools & Agents",
    tag: "APPLIED AI",
    description:
      "Private document assistants, automated data extractors, and intelligent support workflows tailored strictly to your company data.",
    icon: Bot,
    starterPrompt:
      "Hi ST Solutions, we'd love to explore a custom AI assistant or intelligent automation for our workflow:\n\n- ",
    accent: "text-violet-700 bg-violet-50",
  },
  {
    id: "internal-portals",
    title: "Internal Dashboards & Client Portals",
    tag: "OPERATIONS",
    description:
      "Give your team or clients a single source of truth with live analytics, file approvals, role permissions, and custom reporting.",
    icon: LayoutDashboard,
    starterPrompt:
      "Hi ST Solutions, we need a custom internal dashboard / client portal so our team can track everything in one place:\n\n- ",
    accent: "text-sky-700 bg-sky-50",
    span: "md:col-span-2",
  },
  {
    id: "commerce",
    title: "Custom Booking & Commerce Flows",
    tag: "TRANSACTIONS",
    description:
      "When off-the-shelf checkout or booking plugins fall short, we craft tailored scheduling, quoting, and payment experiences.",
    icon: ShoppingBag,
    starterPrompt:
      "Hi ST Solutions, we need a custom booking / ordering system tailored to how our customers buy from us:\n\n- ",
    accent: "text-amber-700 bg-amber-50",
  },
  {
    id: "anything",
    title: "Something Completely Unique?",
    tag: "CUSTOM R&D",
    description:
      "Not sure what category your idea fits into? That's our specialty. Email us your rough idea and we'll figure out the smartest build together.",
    icon: Sparkles,
    starterPrompt:
      "Hi ST Solutions, I have a unique custom idea and would love to consult on the best way to build it:\n\n- ",
    accent: "text-white bg-[#4F46E5]",
    span: "md:col-span-2",
  },
];

interface CapabilitiesSectionProps {
  onSelectStarter: (prefill: { description: string; category: string }) => void;
}

export function CapabilitiesSection({ onSelectStarter }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="relative py-24 sm:py-32 blueprint-dots">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
              // WHAT WE BUILD
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
              If you can describe it, we can engineer it.
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Every project at ST Solutions is built custom to fit your exact requirements. Pick
              any direction below to pre-fill your email brief instantly.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            const isWildcard = cap.id === "anything";

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all ${
                  cap.span ?? ""
                } ${
                  isWildcard
                    ? "border-[#0F172A] bg-[#0F172A] text-white shadow-lg"
                    : "border-slate-200/90 bg-white drafting-card-hover"
                }`}
              >
                {/* Decorative corner grid glow on hover */}
                {isWildcard && (
                  <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#4F46E5]/30 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.06 }}
                      transition={SPRING_TACTILE}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${cap.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span
                      className={`font-mono text-[10px] font-semibold tracking-[0.14em] ${
                        isWildcard ? "text-indigo-300" : "text-slate-400"
                      }`}
                    >
                      {cap.tag}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-xl font-bold ${
                      isWildcard ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {cap.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isWildcard ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {cap.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-dashed border-current/10">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectStarter({
                        description: cap.starterPrompt,
                        category: cap.title,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isWildcard
                        ? "text-indigo-300 hover:text-white"
                        : "text-[#4F46E5] hover:text-[#0F172A]"
                    }`}
                  >
                    <span>Start email brief with this</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
