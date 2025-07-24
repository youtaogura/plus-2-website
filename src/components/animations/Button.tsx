'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PulseButtonProps {
  children: ReactNode;
  className?: string;
}

export default function Button({ children, className = '' }: PulseButtonProps) {
  return (
    <motion.div
      transition={{
        duration: 0.2,
      }}
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{ scale: 0.95 }}
      className={`${className} hover:cursor-pointer`}
    >
      {children}
    </motion.div>
  );
}
