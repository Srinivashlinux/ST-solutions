import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Copy,
  Check,
  RotateCcw,
  CheckCircle2,
  Circle,
  Sparkles,
  ExternalLink,
  MailCheck,
  Handshake,
} from "lucide-react";
import { CONTACT_EMAIL, buildMailtoHref } from "../config/contact";
import {
  Reveal,
  MagneticButton,
  ContactMailSlot,
  SPRING_TACTILE,
} from "./MotionPrimitives";

const PROJECT_TAGS = [
  "Web App",
  "Workflow Automation",
  "AI Tool",
  "Client Portal",
  "Booking / Commerce",
  "Not Sure Yet",
];

const TIMELINES = ["Flexible", "1–2 Months", "ASAP"];

export interface ComposerPrefill {
  description: string;
  category?: string;
  timestamp: number;
}

interface EmailComposerSectionProps {
  prefill: ComposerPrefill | null;
}

export function EmailComposerSection({ prefill }: EmailComposerSectionProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>(["Web App"]);
  const [timeline, setTimeline] = useState<string>("Flexible");
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("Custom Project Inquiry — ST Solutions");
  const [description, setDescription] = useState("");
  const [copied, setCopied] = useState(false);
  const [launchedNotice, setLaunchedNotice] = useState(false);

  // Sync incoming prefill from Hero sandbox or Capabilities cards
  useEffect(() => {
    if (!prefill) return;
    setDescription(prefill.description);
    if (prefill.category) {
      setSubject(`Custom Build Inquiry: ${prefill.category} — ST Solutions`);
    }
  }, [prefill]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      const next = prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag];
      const label = next.length > 0 ? next.join(" + ") : "Custom Project";
      setSubject(`Custom Build Inquiry: ${label} — ST Solutions`);
      return next;
    });
  };

  const formattedBody = [
    "Hello ST Solutions Team,",
    "",
    description.trim()
      ? description.trim()
      : "[Describe what you need us to build here...]",
    "",
    "--- Project Snapshot ---",
    `Focus Areas: ${selectedTags.length > 0 ? selectedTags.join(", ") : "Open to consultation"}`,
    `Target Timeline: ${timeline}`,
    senderName.trim() ? `From: ${senderName.trim()}` : "",
    "",
    "Looking forward to a consultation call!",
  ]
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n");

  const mailtoHref = buildMailtoHref(subject, formattedBody);
  const hasDescription = description.trim().length >= 18;
  const hasTag = selectedTags.length > 0;
  const readinessScore =
    (hasTag ? 30 : 0) + (hasDescription ? 55 : description.trim().length > 0 ? 25 : 0) + (senderName.trim() ? 15 : 0);

  const handleCopy = async () => {
    const recipientDisplay = CONTACT_EMAIL.trim() ? CONTACT_EMAIL : "[Contact Mail ID]";
    const fullText = `To: ${recipientDisplay}\nSubject: ${subject}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleLaunchMail = () => {
    window.location.href = mailtoHref;
    setLaunchedNotice(true);
    setTimeout(() => setLaunchedNotice(false), 4000);
  };

  const handleReset = () => {
    setSelectedTags(["Web App"]);
    setTimeline("Flexible");
    setSenderName("");
    setSubject("Custom Project Inquiry — ST Solutions");
    setDescription("");
  };

  return (
    <section
      id="composer"
      className="relative border-t border-slate-200/80 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Column — Direct Instructions & Blank Contact Mail ID Hub */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
                // START BY EMAIL
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                Describe what you need. We&apos;ll take it from there.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                All it takes is one simple email to{" "}
                <strong className="font-semibold text-slate-900">ST Solutions</strong>. Draft
                your project description right here — then launch it in your email app or copy
                it with one click.
              </p>

              {/* Prominent Contact Mail ID Card */}
              <div className="mt-7 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Direct Consultation Inbox
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    Direct to Builders
                  </span>
                </div>
                <div className="mt-3">
                  <ContactMailSlot className="w-full" />
                </div>
                {!CONTACT_EMAIL.trim() && (
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-slate-400">
                    Contact Mail ID is being added shortly — you can still draft &amp; copy your
                    complete project email below.
                  </p>
                )}

                {/* Email-only contact policy */}
                <div className="mt-3.5 rounded-xl border border-[#4F46E5]/20 bg-indigo-50/60 p-3.5">
                  <div className="flex items-center gap-2 font-display text-xs font-bold text-[#0F172A]">
                    <MailCheck className="h-4 w-4 text-[#4F46E5]" />
                    Email-only first contact
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                    All new project conversations must start through this email inbox, so we can
                    review your brief properly.{" "}
                    <span className="font-semibold text-slate-800">
                      Once the deal is fixed after consultation,
                    </span>{" "}
                    we&apos;ll happily switch to WhatsApp, a phone call, Google Meet, or any
                    platform you prefer.
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-500">
                    <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-indigo-100">
                      <Mail className="h-3 w-3 text-[#4F46E5]" /> Email brief
                    </span>
                    <span className="text-slate-300">→</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-indigo-100">
                      <Handshake className="h-3 w-3 text-[#10B981]" /> Deal fixed
                    </span>
                    <span className="text-slate-300">→</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-indigo-100">
                      Your platform of choice
                    </span>
                  </div>
                </div>
              </div>

              {/* Animated Brief Readiness Meter */}
              <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold uppercase tracking-[0.1em] text-slate-700">
                    Brief Readiness
                  </span>
                  <span className="font-mono font-semibold text-[#4F46E5]">
                    {Math.min(100, readinessScore)}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    animate={{ width: `${Math.min(100, readinessScore)}%` }}
                    transition={SPRING_TACTILE}
                    className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#10B981]"
                  />
                </div>
                <ul className="mt-4 space-y-2 text-xs text-slate-600">
                  {[
                    { done: hasTag, label: "Pick rough area (or 'Not Sure Yet')" },
                    { done: hasDescription, label: "Describe what you need in plain English" },
                    { done: senderName.trim().length > 0, label: "Add your name (optional)" },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center gap-2">
                      {item.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                      )}
                      <span className={item.done ? "text-slate-900 font-medium" : ""}>
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Interactive Email Studio Window */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-2xl bg-white drafting-paper-shadow"
            >
              {/* Window Top Chrome */}
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-[#FAFAFA] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-[#0F172A]">
                      Project Email Composer
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">
                      ST SOLUTIONS // CONSULTATION BRIEF
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Email Header Rows (TO & SUBJECT) */}
              <div className="divide-y divide-slate-100 border-b border-slate-100 px-5 sm:px-6">
                <div className="flex flex-wrap items-center gap-3 py-3.5">
                  <span className="w-20 font-mono text-xs font-medium text-slate-400">
                    TO:
                  </span>
                  {CONTACT_EMAIL.trim() ? (
                    <span className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-1 font-mono text-xs font-medium text-[#4F46E5]">
                      {CONTACT_EMAIL}
                    </span>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        aria-label="ST Solutions Contact Mail ID blank slot"
                        className="inline-block h-7 min-w-[200px] sm:min-w-[240px] rounded-md border border-dashed border-slate-300 bg-slate-50 px-2.5 font-mono text-xs leading-7 text-slate-400 select-none"
                      >
                        &nbsp;
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        (Contact Mail ID — blank for now)
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 py-3">
                  <label
                    htmlFor="brief-subject"
                    className="w-20 shrink-0 font-mono text-xs font-medium text-slate-400"
                  >
                    SUBJECT:
                  </label>
                  <input
                    id="brief-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Body Controls */}
              <div className="space-y-5 p-5 sm:p-6">
                {/* Category Tags */}
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    What are we building? (Select one or more)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROJECT_TAGS.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <motion.button
                          key={tag}
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleTag(tag)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? "bg-[#4F46E5] text-white shadow-xs shadow-[#4F46E5]/25"
                              : "border border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:bg-white"
                          }`}
                        >
                          {tag}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Plain-English Need Description */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="brief-description"
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400"
                    >
                      Describe what you need in your own words
                    </label>
                    <span className="font-mono text-[10px] text-slate-400">
                      {description.length} chars
                    </span>
                  </div>
                  <textarea
                    id="brief-description"
                    rows={6}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Example: We run a logistics team and spend hours updating order statuses manually. We'd love a custom dashboard where drivers update deliveries from their phone and clients automatically get tracking updates..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-[#FAFAFA] p-4 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 transition-all focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#4F46E5]/10"
                  />
                </div>

                {/* Timeline & Optional Name Row */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Preferred Timeline
                    </span>
                    <div className="mt-2 flex gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1">
                      {TIMELINES.map((item) => {
                        const active = timeline === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTimeline(item)}
                            className={`relative flex-1 rounded-lg py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              active ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="timelinePill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-lg bg-white shadow-xs"
                              />
                            )}
                            <span className="relative z-10">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sender-name"
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400"
                    >
                      Your Name / Company (Optional)
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex from Acme Studio"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Live Email Preview Strip */}
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    <Sparkles className="h-3 w-3 text-[#4F46E5]" />
                    Formatted Email Preview
                  </div>
                  <pre className="mt-2 max-h-32 overflow-y-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-600">
                    {formattedBody}
                  </pre>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                  <MagneticButton
                    onClick={handleLaunchMail}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#4F46E5]/20 transition-colors hover:bg-[#4338CA] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open in Email App</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </MagneticButton>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied Brief!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Full Email</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <AnimatePresence>
                  {launchedNotice && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-2.5 text-xs text-emerald-800"
                    >
                      Your email draft has been handed to your default mail client.{" "}
                      {!CONTACT_EMAIL.trim() &&
                        "Since the Contact Mail ID is currently blank, you can paste the recipient address once added."}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
