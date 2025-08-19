import { create } from "zustand";
import { type Playlist, type Song} from "@/lib/data.ts";

export interface CurrentMusic {
  playlist: Playlist | null;
  song: Song | null;
  songs: Song[];
}

export interface PlayerStore {
  isPlaying: boolean;
  isShuffleActive: boolean;
  isRepeatActive: boolean;
  currentMusic: CurrentMusic;
  volume: number;
  setVolume: (volume: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setCurrentMusic: (currentMusic: CurrentMusic) => void;
  setIsShuffleActive: (isShuffleActive: boolean) => void;
  setIsRepeatActive: (isRepeatActive: boolean) => void;
}


export const usePlayerStore = create<PlayerStore>((set) => ({
  isPlaying: false,
  isShuffleActive: false,
  isRepeatActive: false,
  currentMusic: { playlist: null, song: null, songs: [] },
  volume: 0.1,
  setVolume: (volume) => set({ volume }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setCurrentMusic: (currentMusic) => {set({currentMusic})},
  setIsShuffleActive: (isShuffleActive) => set({ isShuffleActive }),
  setIsRepeatActive: (isRepeatActive) => set({ isRepeatActive }),
}));