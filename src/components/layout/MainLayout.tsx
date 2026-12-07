import React, { useRef } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { StarlightOverlay } from '../common/StarlightOverlay';
import { StudyAudioDock } from '../common/StudyAudioDock';
import { useAppUi } from '../../context/AppUiContext';
import { useStudyAudio } from '../../context/AudioContext';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { openEasterEgg } = useAppUi();
  const { playClick } = useStudyAudio();
  const clicksRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const handleRightSignatureClick = () => {
    playClick();
    clicksRef.current += 1;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    if (clicksRef.current >= 3) {
      clicksRef.current = 0;
      openEasterEgg('cortis');
      return;
    }
    timerRef.current = window.setTimeout(() => {
      clicksRef.current = 0;
    }, 1800);
  };

  return (
    <div className="app-shell">
      <StarlightOverlay variant="global" />
      <Header />
      <aside className="right-margin-credit" aria-label="Chữ kí tác giả">
        <span className="right-margin-credit-line" aria-hidden="true" />
        <button
          type="button"
          className="right-margin-credit-label"
          onClick={handleRightSignatureClick}
          title="Hưng · 23 · 1/5/2026"
        >
          Hưng · 23 · 1/5/2026
        </button>
        <span className="right-margin-credit-line" aria-hidden="true" />
      </aside>
      <main className="main-content" style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </main>
      <StudyAudioDock />
      <Footer />
    </div>
  );
};
