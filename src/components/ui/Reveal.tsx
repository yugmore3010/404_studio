import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  index?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}

const STAGGER_STEP_SECONDS = 0.06;

export function Reveal({
  children,
  index = 0,
  delay = 0,
  className,
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: delay + index * STAGGER_STEP_SECONDS,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
