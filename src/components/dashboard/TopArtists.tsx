'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useStore } from '@/store/useStore';
import { getTopArtists } from '@/lib/spotify';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

export const TopArtists = () => {
  const { data: session } = useSession();
  const { timeRange } = useStore();
  const [artists, setArtists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtists = async () => {
      if (session?.user?.accessToken) {
        setLoading(true);
        try {
          const data = await getTopArtists(session.user.accessToken, timeRange, 10);
          setArtists(data.items);
        } catch (error) {
          console.error("Failed to fetch artists", error);
        }
        setLoading(false);
      }
    };
    fetchArtists();
  }, [session, timeRange]);

  return (
    <Card className="w-full">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <span className="text-neon-purple">#</span> Top Artists
      </h2>
      
      {loading ? (
        <div className="grid grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 animate-pulse">
              <div className="w-24 h-24 bg-white/5 rounded-full" />
              <div className="h-4 bg-white/5 rounded w-16" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {artists.map((artist, index) => (
            <motion.div 
              key={artist.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-neon-purple opacity-0 group-hover:opacity-40 rounded-full blur-md transition-opacity duration-300" />
                <img 
                  src={artist.images[1]?.url || artist.images[0]?.url} 
                  alt={artist.name} 
                  className="w-24 h-24 rounded-full object-cover relative z-10 border-2 border-transparent group-hover:border-neon-purple transition-colors duration-300"
                />
              </div>
              <p className="text-white font-medium text-center text-sm truncate w-full group-hover:text-neon-purple transition-colors">
                {artist.name}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </Card>
  );
};
