import React, { createContext, useContext, useEffect, useState } from 'react';
import { AmbientTrackId, soundEngine } from '../utils/soundEngine';

interface AudioContextValue {
  sfxEnabled: boolean;
  setSfxEnabled: (enabled: boolean) => void;
  musicTrack: AmbientTrackId;
  setMusicTrack: (track: AmbientTrackId) => void;
  volume: number;
  setVolume: (vol: number) => void;
  playClick: () => void;
  playSuccess: () => void;
  playError: () => void;
  playChime: () => void;
  playMagic: () => void;
}

const SFX_KEY = 'tkc_sfx_enabled';
const VOL_KEY = 'tkc_music_volume';

const StudyAudioContext = createContext<AudioContextValue | undefined>(undefined);

export const StudyAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SFX_KEY);
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });

  const [musicTrack, setMusicTrackState] = useState<AmbientTrackId>('off');
  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VOL_KEY);
      const parsed = saved ? Number(saved) : 0.4;
      return Number.isFinite(parsed) ? Math.max(0.05, Math.min(1, parsed)) : 0.4;
    } catch {
      return 0.4;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SFX_KEY, sfxEnabled ? '1' : '0');
    } catch {
      // Ignore
    }
  }, [sfxEnabled]);

  useEffect(() => {
    soundEngine.setVolume(volume);
    try {
      localStorage.setItem(VOL_KEY, String(volume));
    } catch {
      // Ignore
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      soundEngine.stopAmbient();
    };
  }, []);

  const setMusicTrack = (track: AmbientTrackId) => {
    setMusicTrackState(track);
    soundEngine.setVolume(volume);
    soundEngine.startAmbient(track);
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
  };

  const playClick = () => {
    if (sfxEnabled) soundEngine.playSfx('click');
  };
  const playSuccess = () => {
    if (sfxEnabled) soundEngine.playSfx('success');
  };
  const playError = () => {
    if (sfxEnabled) soundEngine.playSfx('error');
  };
  const playChime = () => {
    if (sfxEnabled) soundEngine.playSfx('chime');
  };
  const playMagic = () => {
    if (sfxEnabled) soundEngine.playSfx('magic');
  };

  return (
    <StudyAudioContext.Provider
      value={{
        sfxEnabled,
        setSfxEnabled,
        musicTrack,
        setMusicTrack,
        volume,
        setVolume,
        playClick,
        playSuccess,
        playError,
        playChime,
        playMagic,
      }}
    >
      {children}
    </StudyAudioContext.Provider>
  );
};

export function useStudyAudio(): AudioContextValue {
  const ctx = useContext(StudyAudioContext);
  if (!ctx) {
    throw new Error('useStudyAudio must be used within StudyAudioProvider');
  }
  return ctx;
}
