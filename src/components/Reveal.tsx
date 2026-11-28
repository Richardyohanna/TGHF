
import type { ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
};

const Reveal = ({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: false, amount: 0.18 });

  const hidden = {
    up: { opacity: 0, y: 35 },
    left: { opacity: 0, x: -35 },
    right: { opacity: 0, x: 35 },
    scale: { opacity: 0, scale: 0.94 },
  }[direction];

  const visible = {
    up: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    scale: { opacity: 1, scale: 1 },
  }[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={reduceMotion || isInView ? visible : hidden}
      transition={{
        duration: 1.4,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
