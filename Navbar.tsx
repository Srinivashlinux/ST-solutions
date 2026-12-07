import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MagneticButton } from "./MotionPrimitives";

interface NavbarProps {
  onStartBrief: () => void;
}

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "What We Build", href: "#capabilities" },
  { label: "Draft Email", href: "#composer" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onStartBrief }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAFAFA]/85 backdrop-blur-md border-b border-slate-200/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* ST Solutions Geometric Monogram */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <motion.div
            whileHover={{ rotate: -4, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white shadow-sm overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#4F46E5]/50 via-transparent to-[#10B981]/30 opacity-80 group-hover:opacity-100 transition-opacity" />
            <svg viewBox="0 0 36 36" className="relative h-6 w-6" fill="none">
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
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[#0F172A]">
              ST Solutions
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 mt-0.5">
              Custom Build Studio
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/75 px-2 py-1.5 backdrop-blur-sm">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/90 hover:text-[#0F172A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton
            onClick={onStartBrief}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#4F46E5] cursor-pointer"
          >
            <span>Describe Your Need</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartBrief();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-3 text-sm font-semibold text-white"
              >
                Describe Your Need
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
