import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useStudyAudio } from './AudioContext';

export type EasterEggKind = 'vy-ngan' | 'cortis';

interface AppUiContextValue {
  introVisible: boolean;
  dismissIntro: () => void;
  replayIntro: () => void;
  activeEasterEgg: EasterEggKind | null;
  openEasterEgg: (kind?: EasterEggKind) => void;
  closeEasterEgg: () => void;
}

const INTRO_SESSION_KEY = 'tkc_intro_seen_v1';

const AppUiContext = createContext<AppUiContextValue | undefined>(undefined);

export const AppUiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { playMagic, playClick } = useStudyAudio();

  const [introVisible, setIntroVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [activeEasterEgg, setActiveEasterEgg] = useState<EasterEggKind | null>(null);
  const keyBufferRef = useRef('');

  const dismissIntro = () => {
    setIntroVisible(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage error
    }
  };

  const replayIntro = () => {
    playClick();
    setIntroVisible(true);
  };

  const openEasterEgg = (kind: EasterEggKind = 'vy-ngan') => {
    playMagic();
    setActiveEasterEgg(kind);
  };

  const closeEasterEgg = () => {
    playClick();
    setActiveEasterEgg(null);
  };

  // Global keyboard listener for typing "cortis" anywhere outside inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1) return;
      keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-12);
      if (keyBufferRef.current.endsWith('cortis')) {
        keyBufferRef.current = '';
        playMagic();
        setActiveEasterEgg('cortis');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AppUiContext.Provider
      value={{
        introVisible,
        dismissIntro,
        replayIntro,
        activeEasterEgg,
        openEasterEgg,
        closeEasterEgg,
      }}
    >
      {children}
    </AppUiContext.Provider>
  );
};

export function useAppUi(): AppUiContextValue {
  const ctx = useContext(AppUiContext);
  if (!ctx) {
    throw new Error('useAppUi must be used within AppUiProvider');
  }
  return ctx;
}
