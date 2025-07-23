"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

interface CountUpProps {
  from: number;
  to: number;
  duration?: number;
  className?: string;
  suffix?: string;
}

export default function CountUp({ 
  from, 
  to, 
  duration = 2,
  className = "",
  suffix = ""
}: CountUpProps) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration });
    return controls.stop;
  }, [count, to, duration]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
}