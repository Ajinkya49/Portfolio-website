import { motion } from 'motion/react';

interface DraftingRuleProps {
  dark?: boolean;
  delay?: number;
  className?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DraftingRule({
  dark = false,
  delay = 0,
  className = ''
}: DraftingRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT_EXPO }}
      style={{ transformOrigin: 'left' }}
      className={`h-px w-full ${
        dark ? 'bg-[#F1EFEB]/14' : 'bg-[#141311]/13'
      } ${className}`}
    />
  );
}
