import { create } from 'zustand';

interface UserState {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
  setTimeRange: (range: 'short_term' | 'medium_term' | 'long_term') => void;
  activeTrack: any | null;
  setActiveTrack: (track: any | null) => void;
  is3dEnabled: boolean;
  toggle3d: () => void;
}

export const useStore = create<UserState>((set) => ({
  timeRange: 'short_term',
  setTimeRange: (range) => set({ timeRange: range }),
  activeTrack: null,
  setActiveTrack: (track) => set({ activeTrack: track }),
  is3dEnabled: true,
  toggle3d: () => set((state) => ({ is3dEnabled: !state.is3dEnabled })),
}));
