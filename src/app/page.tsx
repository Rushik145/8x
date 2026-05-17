import React from 'react';
import { HeroScene } from '@/components/3d/HeroScene';
import { LoginButton } from '@/components/ui/LoginButton';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <HeroScene />
      
      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 neon-text mt-20">
          Unleash Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">
            Music Aura
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 backdrop-blur-sm bg-black/40 p-6 rounded-xl border border-glass-border">
          Experience your Spotify statistics in a breathtaking, futuristic 3D environment. 
          Discover your unique listening personality, explore animated heatmaps, and share your vibe.
        </p>
        
        <LoginButton />
        
        <div className="mt-20 flex gap-12 opacity-80 backdrop-blur-sm bg-black/20 p-6 rounded-2xl border border-glass-border">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-neon-purple">3D</span>
            <span className="text-xs uppercase tracking-widest mt-1">Visuals</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-neon-pink">AI</span>
            <span className="text-xs uppercase tracking-widest mt-1">Analysis</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-neon-blue">4K</span>
            <span className="text-xs uppercase tracking-widest mt-1">Exports</span>
          </div>
        </div>
      </div>
    </div>
  );
}
