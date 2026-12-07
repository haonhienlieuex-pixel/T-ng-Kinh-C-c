import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Emblem } from './Emblem';
import { StarlightOverlay } from './StarlightOverlay';
import { useStudyAudio } from '../../context/AudioContext';

interface WebIntroOverlayProps {
  visible: boolean;
  onDismiss: () => void;
}

export const WebIntroOverlay: React.FC<WebIntroOverlayProps> = ({ visible, onDismiss }) => {
  const [closing, setClosing] = useState(false);
  const { playChime } = useStudyAudio();

  useEffect(() => {
    if (!visible) return;
    setClosing(false);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    const timer = window.setTimeout(() => {
      setClosing(true);
      window.setTimeout(onDismiss, 320);
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) return null;

  const handleClose = () => {
    playChime();
    setClosing(true);
    window.setTimeout(onDismiss, 220);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'rgba(11, 21, 38, 0.92)',
        backdropFilter: 'blur(8px)',
        opacity: closing ? 0 : 1,
        transition: 'opacity 280ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <StarlightOverlay variant="hero" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '720px',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid rgba(217, 188, 131, 0.42)',
          background: '#101D32',
          color: '#F5F0E5',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.5)',
          transform: closing ? 'scale(0.98)' : 'scale(1)',
          transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
          <img
            src="/src/assets/images/illus_knowledge_vault_1796662651818.jpg"
            alt="Cổng vòm thư viện Tàng Kinh Các"
            referrerPolicy="no-referrer"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, #101D32 5%, rgba(16, 29, 50, 0.35) 60%, rgba(16, 29, 50, 0.2) 100%)',
            }}
          />
        </div>

        <div style={{ padding: '12px 32px 32px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F5F0E5',
              marginBottom: '10px',
            }}
          >
            <Emblem size={36} />
          </div>

          <div
            style={{
              fontSize: '12px',
              letterSpacing: '0.12em',
              color: '#D9BC83',
              fontWeight: 600,
              marginBottom: '6px',
            }}
          >
            THƯ VIỆN TRI THỨC SỐ THPT · LỚP 10 KẾT NỐI TRI THỨC
          </div>

          <h2
            id="intro-title"
            style={{
              margin: '0 0 8px',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 2.85rem)',
              fontWeight: 700,
              color: '#F5F0E5',
            }}
          >
            TÀNG KINH CÁC
          </h2>

          <p style={{ margin: '0 0 10px', color: '#D9BC83', fontSize: '1.05rem', fontWeight: 500 }}>
            Tích lũy tri thức – Khai mở tương lai
          </p>

          <p
            style={{
              margin: '0 auto 22px',
              maxWidth: '52ch',
              color: '#D4DCE8',
              fontSize: '14px',
              lineHeight: 1.6,
            }}
          >
            Tổng hợp bài học trọng tâm, thư viện công thức KaTeX kèm công thức suy ra, mẹo học tập ngẫu nhiên và nhạc nền tập trung.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            <button
              type="button"
              onClick={handleClose}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '42px',
                padding: '10px 22px',
                borderRadius: '8px',
                border: '1px solid #D9BC83',
                background: '#D9BC83',
                color: '#101D32',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              <span>Bước vào thư viện</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ marginTop: '18px', fontSize: '12.5px', color: '#D9BC83', fontWeight: 500 }}>
            by Hưngg · Signature 23 · 1/5/2026
          </div>
        </div>
      </div>
    </div>
  );
};
