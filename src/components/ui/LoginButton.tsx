'use client';

import React from 'react';
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';

export const LoginButton = () => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(29, 185, 84, 0.5)' }}
      whileTap={{ scale: 0.95 }}
      onClick={() => signIn('spotify', { callbackUrl: '/dashboard' })}
      className="relative overflow-hidden group px-8 py-4 rounded-full bg-spotify-green text-black font-bold text-xl tracking-wide transition-all"
    >
      <span className="relative z-10 flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.54.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15.001 10.62 18.72 12.9c.42.18.6.72.24 1.14zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.54-1.02.72-1.56.3z" />
        </svg>
        Connect with Spotify
      </span>
      <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-neon-green via-spotify-green to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
    </motion.button>
  );
};
