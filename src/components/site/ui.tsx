import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
  light,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", light && "text-gold")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-5 text-balance text-4xl leading-[1.05] md:text-6xl",
          light ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-6 text-base leading-relaxed md:text-lg",
            light ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "ghostLight";
  className?: string;
};
export function Btn({ href, children, variant = "solid", className }: BtnProps) {
  const styles = {
    solid: "bg-primary text-primary-foreground hover:bg-earth",
    outline: "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground",
    light: "bg-ivory text-primary hover:bg-gold hover:text-foreground",
    ghostLight: "border border-ivory/50 text-ivory hover:bg-ivory hover:text-primary",
  }[variant];
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.18em] transition-all duration-500",
        styles,
        className,
      )}
    >
      {children}
    </a>
  );
}

/** Minimal line-drawn botanical sprig */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
      aria-hidden
    >
      <path d="M60 218 C60 160 58 100 62 4" />
      {[30, 60, 90, 120, 150, 180].map((y, i) => (
        <g key={y}>
          <path
            d={`M61 ${y + 10} C${40 - i} ${y} ${24 - i} ${y - 8} ${18 - i} ${y - 22} C${34} ${y - 18} ${50} ${y - 6} 61 ${y + 10}`}
          />
          <path
            d={`M61 ${y + 25} C${80 + i} ${y + 15} ${96 + i} ${y + 7} ${102 + i} ${y - 7} C${86} ${y - 3} ${70} ${y + 9} 61 ${y + 25}`}
          />
        </g>
      ))}
    </svg>
  );
}
