'use client';

import React from 'react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { motion } from 'framer-motion';

export const Navbar = () => {
  const { data: session, status } = useSession();

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 mx-auto max-w-7xl mt-4 glass"
    >
      <Link href="/" className="text-2xl font-bold tracking-tighter neon-text">
        Statify<span className="text-spotify-green">3D</span>
      </Link>
      
      <div className="flex items-center gap-6">
        {status === 'loading' ? (
          <div className="w-20 h-8 rounded-full bg-glass animate-pulse" />
        ) : session ? (
          <>
            <Link href="/dashboard" className="text-sm font-medium hover:text-spotify-green transition-colors">
              Dashboard
            </Link>
            <div className="flex items-center gap-4">
              {session.user?.image && (
                <img src={session.user.image} alt="User avatar" className="w-8 h-8 rounded-full border border-glass-border" />
              )}
              <button 
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-sm font-medium px-4 py-2 rounded-full bg-glass hover:bg-glass-hover transition-colors"
              >
                Sign Out
              </button>
            </div>
          </>
        ) : (
          <button 
            onClick={() => signIn('spotify', { callbackUrl: '/dashboard' })}
            className="text-sm font-medium px-6 py-2 rounded-full bg-spotify-green text-black hover:bg-[#1ed760] transition-colors"
          >
            Connect Spotify
          </button>
        )}
      </div>
    </motion.nav>
  );
};
