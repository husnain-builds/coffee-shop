"use client";

import { motion, type MotionProps } from "framer-motion";

type SlideInProps = MotionProps & {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right";
  delay?: number;
};

export function SlideIn({
  children,
  className,
  direction = "left",
  delay = 0,
  ...props
}: SlideInProps) {
  const x = direction === "left" ? -48 : 48;

  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
