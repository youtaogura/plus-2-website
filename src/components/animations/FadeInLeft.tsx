"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInLeftProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export default function FadeInLeft({ 
  children, 
  delay = 0, 
  duration = 0.8,
  className = ""
}: FadeInLeftProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration, 
        delay,
        ease: [0.25, 0.25, 0.25, 0.75]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}