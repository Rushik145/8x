'use client';

import React, { useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card } from '../ui/Card';
import html2canvas from 'html2canvas';

export const PersonalityCard = () => {
  const { data: session } = useSession();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportAsPNG = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2, // High resolution
        logging: false,
        useCORS: true,
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `Statify3D_Aura_${session?.user?.name || 'Listener'}.png`;
      link.click();
    } catch (err) {
      console.error('Failed to export image', err);
    }
    setIsExporting(false);
  };

  return (
    <Card className="w-full flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-6 self-start flex items-center gap-2">
        <span className="text-neon-pink">#</span> Share Aura
      </h2>
      
      {/* The Exportable Card */}
      <div 
        ref={cardRef} 
        className="relative w-80 h-[480px] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,0,127,0.3)] border border-white/20 p-6 flex flex-col justify-between"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-neon-purple/20 to-background backdrop-blur-3xl -z-10" />
        
        {/* Dynamic decorative elements */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-neon-pink rounded-full mix-blend-screen filter blur-[60px] opacity-60 -z-10 animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-neon-purple rounded-full mix-blend-screen filter blur-[60px] opacity-60 -z-10 animate-pulse" />

        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white/90">Statify<span className="text-neon-pink">3D</span></h3>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-1">Listening Aura</p>
          </div>
          {session?.user?.image && (
            <img 
              src={session.user.image} 
              alt="Avatar" 
              className="w-12 h-12 rounded-full border-2 border-white/20 shadow-lg"
            />
          )}
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Top Vibe</p>
            <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Midnight Dreamer
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <p className="text-[10px] text-white/50 uppercase">Top Genre</p>
              <p className="font-bold text-sm truncate">Synthwave</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <p className="text-[10px] text-white/50 uppercase">Energy Level</p>
              <p className="font-bold text-sm truncate text-neon-green">94%</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end border-t border-white/10 pt-4">
          <div>
            <p className="text-xs font-medium text-white/80">{session?.user?.name || 'Listener'}</p>
            <p className="text-[10px] text-white/40">Spotify Stats 2026</p>
          </div>
          <svg className="w-6 h-6 text-white/60" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.54.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15.001 10.62 18.72 12.9c.42.18.6.72.24 1.14zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.54-1.02.72-1.56.3z" />
          </svg>
        </div>
      </div>

      <button 
        onClick={exportAsPNG}
        disabled={isExporting}
        className="mt-6 px-8 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-80"
      >
        {isExporting ? 'Exporting...' : 'Download PNG'}
      </button>
    </Card>
  );
};
