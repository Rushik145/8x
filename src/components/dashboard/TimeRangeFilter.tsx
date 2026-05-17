'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { cn } from '../ui/Card';

export const TimeRangeFilter = () => {
  const { timeRange, setTimeRange } = useStore();
  
  const options = [
    { value: 'short_term', label: '4 Weeks' },
    { value: 'medium_term', label: '6 Months' },
    { value: 'long_term', label: 'All Time' },
  ] as const;

  return (
    <div className="flex p-1 rounded-full bg-glass border border-glass-border">
      {options.map((option) => {
        const isActive = timeRange === option.value;
        return (
          <button
            key={option.value}
            onClick={() => setTimeRange(option.value)}
            className={cn(
              "relative px-6 py-2 rounded-full text-sm font-medium transition-colors z-10",
              isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-white/10 rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
