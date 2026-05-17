'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-16 h-16 border-4 border-spotify-green border-t-transparent rounded-full animate-spin"
      />
    </div>
  );
};
