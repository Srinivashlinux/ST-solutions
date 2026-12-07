import { ArrowUpRight } from "lucide-react";
import { ContactMailSlot } from "./MotionPrimitives";

export function Footer({ onStartBrief }: { onStartBrief: () => void }) {
  return (
    <footer className="border-t border-slate-200/90 bg-white py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none">
                  <path
                    d="M14.5 11.5H9.5C7.84315 11.5 6.5 12.8431 6.5 14.5C6.5 16.1569 7.84315 17.5 9.5 17.5H13.5C15.1569 17.5 16.5 18.8431 16.5 20.5C16.5 22.1569 15.1569 23.5 13.5 23.5H7.5"
                    stroke="white"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19.5 11.5H29.5M24.5 11.5V23.5"
                    stroke="#A5B4FC"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="29.5" cy="23.5" r="2" fill="#10B981" />
                </svg>
              </div>
              <div>
                <div className="font-display text-base font-bold text-[#0F172A]">
                  ST Solutions
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  Custom Engineering &amp; Consultation
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Tell us what you need in a single email. We consult with you directly and build
              it custom from the ground up.
            </p>
          </div>

          {/* Contact Mail ID Column */}
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-3">
              Direct Contact
            </div>
            <ContactMailSlot compact />
            <p className="mt-3 max-w-[260px] text-[11px] leading-relaxed text-slate-500">
              New projects start through email only. Once the deal is fixed, we&apos;ll switch to
              WhatsApp, phone, or video — whichever you prefer.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-1">
              Explore
            </div>
            <a
              href="#how-it-works"
              className="text-sm text-slate-600 hover:text-[#4F46E5] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#capabilities"
              className="text-sm text-slate-600 hover:text-[#4F46E5] transition-colors"
            >
              What We Build
            </a>
            <a
              href="#faq"
              className="text-sm text-slate-600 hover:text-[#4F46E5] transition-colors"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={onStartBrief}
              className="mt-1 inline-flex items-center gap-1 text-left text-sm font-semibold text-[#4F46E5] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              <span>Draft Project Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} ST Solutions. Built custom for every client.</span>
          <span className="font-mono text-[11px]">
            EMAIL → CONSULT → BUILD
          </span>
        </div>
      </div>
    </footer>
  );
}
