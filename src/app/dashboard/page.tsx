import React from 'react';
import { TimeRangeFilter } from '@/components/dashboard/TimeRangeFilter';
import { TopTracks } from '@/components/dashboard/TopTracks';
import { TopArtists } from '@/components/dashboard/TopArtists';
import { ListeningHeatmap } from '@/components/dashboard/ListeningHeatmap';
import { PersonalityCard } from '@/components/dashboard/PersonalityCard';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/');
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Welcome back, <span className="text-neon-purple">{session.user?.name || 'Listener'}</span>
          </h1>
          <p className="text-gray-400">Here is your Spotify analytics dashboard.</p>
        </div>
        <TimeRangeFilter />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ListeningHeatmap />
          <TopTracks />
        </div>
        <div className="space-y-8">
          <PersonalityCard />
          <TopArtists />
        </div>
      </div>
    </div>
  );
}
