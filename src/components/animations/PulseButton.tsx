"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PulseButtonProps {
  children: ReactNode;
  className?: string;
}

export default function PulseButton({ 
  children,
  className = ""
}: PulseButtonProps) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.02, 1],
        boxShadow: [
          "0 0 0 0 rgba(59, 130, 246, 0.7)",
          "0 0 0 10px rgba(59, 130, 246, 0)",
          "0 0 0 0 rgba(59, 130, 246, 0)"
        ]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "loop"
      }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}