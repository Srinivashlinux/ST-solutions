import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useScroll } from "framer-motion";
import { Mail, Check, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "../config/contact";

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 380,
  damping: 28,
  mass: 0.7,
};

export const SPRING_SMOOTH = {
  type: "spring" as const,
  stiffness: 180,
  damping: 24,
  mass: 0.9,
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#10B981] origin-left z-50 pointer-events-none"
    />
  );
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  onClick,
  type = "button",
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={className}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}

export function ContactMailSlot({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const hasEmail = CONTACT_EMAIL.trim().length > 0;

  const handleCopy = () => {
    if (!hasEmail) return;
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/90 backdrop-blur-sm ${
        compact ? "px-3 py-2" : "px-4 py-2.5"
      } shadow-xs ${className}`}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5]/10 text-[#4F46E5]">
        <Mail className="h-4 w-4" />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
          Contact Mail ID
        </span>
        {hasEmail ? (
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-sm font-medium text-slate-900 hover:text-[#4F46E5] transition-colors truncate"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy contact mail ID"
              className="text-slate-400 hover:text-[#4F46E5] transition-colors p-1 rounded"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 mt-0.5">
            <span
              aria-label="Contact Mail ID left blank"
              className="inline-block h-5 min-w-[160px] sm:min-w-[200px] rounded border border-dashed border-slate-300 bg-slate-50/90 px-2 font-mono text-xs leading-5 text-slate-400 select-none"
            >
              &nbsp;
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              To be updated
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
