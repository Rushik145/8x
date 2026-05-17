'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useStore } from '@/store/useStore';
import { getTopTracks } from '@/lib/spotify';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

export const TopTracks = () => {
  const { data: session } = useSession();
  const { timeRange } = useStore();
  const [tracks, setTracks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTracks = async () => {
      if (session?.user?.accessToken) {
        setLoading(true);
        try {
          const data = await getTopTracks(session.user.accessToken, timeRange, 10);
          setTracks(data.items);
        } catch (error) {
          console.error("Failed to fetch tracks", error);
        }
        setLoading(false);
      }
    };
    fetchTracks();
  }, [session, timeRange]);

  return (
    <Card className="w-full">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <span className="text-neon-green">#</span> Top Tracks
      </h2>
      
      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 animate-pulse">
              <div className="w-12 h-12 bg-white/5 rounded-md" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-white/5 rounded w-1/3" />
                <div className="h-3 bg-white/5 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {tracks.map((track, index) => (
            <motion.div 
              key={track.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer"
            >
              <div className="text-gray-500 font-mono w-6 text-right group-hover:text-neon-green transition-colors">
                {index + 1}
              </div>
              <img 
                src={track.album.images[2]?.url || track.album.images[0]?.url} 
                alt={track.name} 
                className="w-12 h-12 rounded-md shadow-md"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate group-hover:text-neon-green transition-colors">
                  {track.name}
                </p>
                <p className="text-gray-400 text-sm truncate">
                  {track.artists.map((a: any) => a.name).join(', ')}
                </p>
              </div>
              <div className="text-gray-500 text-sm">
                {Math.floor(track.duration_ms / 60000)}:{((track.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </Card>
  );
};
