'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

export const ListeningHeatmap = () => {
  // Mock data for heatmap (since Spotify API doesn't provide historical play times easily without full data export)
  // Real implementation would process the Recently Played endpoint over time
  const [data, setData] = useState<number[][]>([]);
  
  useEffect(() => {
    // Generate 7 days x 24 hours of mock data
    const mock = Array(7).fill(0).map(() => 
      Array(24).fill(0).map(() => Math.floor(Math.random() * 10))
    );
    setData(mock);
  }, []);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getIntensityColor = (value: number) => {
    if (value === 0) return 'bg-white/5';
    if (value < 3) return 'bg-[#1DB954]/40';
    if (value < 6) return 'bg-[#1DB954]/60';
    if (value < 8) return 'bg-[#1DB954]/80';
    return 'bg-[#1DB954] shadow-[0_0_10px_rgba(29,185,84,0.5)]';
  };

  return (
    <Card className="w-full overflow-hidden">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <span className="text-neon-blue">#</span> Listening Habits
      </h2>
      
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[600px] flex">
          {/* Y-Axis (Days) */}
          <div className="flex flex-col gap-2 mr-4 mt-6">
            {days.map((day) => (
              <div key={day} className="h-4 text-xs text-gray-400 flex items-center">
                {day}
              </div>
            ))}
          </div>
          
          <div className="flex-1">
            {/* X-Axis (Hours) */}
            <div className="flex gap-2 mb-2">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="w-4 h-4 text-xs text-gray-500 text-center">
                  {i % 4 === 0 ? i : ''}
                </div>
              ))}
            </div>
            
            {/* Grid */}
            <div className="flex flex-col gap-2">
              {data.map((day, dayIdx) => (
                <div key={dayIdx} className="flex gap-2">
                  {day.map((hour, hourIdx) => (
                    <motion.div
                      key={`${dayIdx}-${hourIdx}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: (dayIdx * 24 + hourIdx) * 0.005,
                        type: 'spring',
                        stiffness: 200
                      }}
                      className={`w-4 h-4 rounded-sm ${getIntensityColor(hour)} cursor-help hover:ring-2 hover:ring-white transition-all`}
                      title={`${days[dayIdx]} ${hourIdx}:00 - ${hour} plays`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
