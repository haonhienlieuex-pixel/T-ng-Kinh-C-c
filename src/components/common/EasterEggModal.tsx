import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Disc3,
  Heart,
  Music2,
  RefreshCw,
  Sparkles,
  Stars,
  User,
  X,
} from 'lucide-react';
import { EasterEggKind } from '../../context/AppUiContext';
import { useStudyAudio } from '../../context/AudioContext';
import { CORTIS_GROUP_META, CORTIS_SPOTLIGHTS } from '../../data';

interface EasterEggModalProps {
  kind: EasterEggKind | null;
  onClose: () => void;
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({ kind, onClose }) => {
  const { playChime, playClick } = useStudyAudio();
  const [cortisIndex, setCortisIndex] = useState(0);
  const [imgErr, setImgErr] = useState(false);
  const lastIndexRef = useRef<number>(-1);

  useEffect(() => {
    if (kind === 'cortis') {
      const total = CORTIS_SPOTLIGHTS.length;
      const candidates = Array.from({ length: total }, (_, idx) => idx).filter(
        (idx) => idx !== lastIndexRef.current
      );
      const nextIdx = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
      lastIndexRef.current = nextIdx;
      setCortisIndex(nextIdx);
      setImgErr(false);
    }
  }, [kind]);

  if (!kind) return null;

  const isCortis = kind === 'cortis';
  const spotlight = CORTIS_SPOTLIGHTS[cortisIndex] ?? CORTIS_SPOTLIGHTS[0];

  const handleNextSpotlight = () => {
    playChime();
    setImgErr(false);
    setCortisIndex((prev) => {
      const next = (prev + 1) % CORTIS_SPOTLIGHTS.length;
      lastIndexRef.current = next;
      return next;
    });
  };

  const handleSelectSpotlight = (idx: number) => {
    playClick();
    setImgErr(false);
    lastIndexRef.current = idx;
    setCortisIndex(idx);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="easter-egg-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(11, 21, 38, 0.86)',
        backdropFilter: 'blur(6px)',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: isCortis ? '620px' : '470px',
          padding: isCortis ? '26px 24px 24px' : '34px 28px',
          borderRadius: '14px',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-gold)',
          boxShadow: 'var(--shadow-md)',
          textAlign: isCortis ? 'left' : 'center',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông điệp bí mật"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '34px',
            height: '34px',
            borderRadius: '6px',
            border: '1px solid var(--border-subtle)',
            background: 'transparent',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            zIndex: 3,
          }}
        >
          <X size={16} />
        </button>

        {isCortis ? (
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--accent-gold)',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                marginBottom: '6px',
              }}
            >
              <Stars size={16} />
              <span>
                {CORTIS_GROUP_META.agency} · DEBUT {CORTIS_GROUP_META.debutDate}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: '10px',
                paddingRight: '36px',
                marginBottom: '10px',
              }}
            >
              <h2
                id="easter-egg-title"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.65rem, 3.2vw, 2.15rem)',
                  fontWeight: 700,
                  color: 'var(--accent-gold)',
                  letterSpacing: '0.04em',
                }}
              >
                {CORTIS_GROUP_META.name} ({CORTIS_GROUP_META.hangul})
              </h2>
              <span
                className="tabular-nums"
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                EP: {CORTIS_GROUP_META.epTitle}
              </span>
            </div>

            <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              {CORTIS_GROUP_META.identity}
            </p>

            {/* Visual card + spotlight */}
            <div
              style={{
                position: 'relative',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid var(--border-gold)',
                marginBottom: '14px',
                background: '#0B1526',
              }}
            >
              {!imgErr ? (
                <img
                  src={spotlight.imageUrl}
                  alt={`${spotlight.memberName} – ${spotlight.songTitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  style={{
                    width: '100%',
                    height: '240px',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              ) : (
                <div
                  style={{
                    height: '200px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Disc3 size={44} />
                </div>
              )}

              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(11,21,38,0.08) 25%, rgba(11,21,38,0.92) 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  gap: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      color: spotlight.accentHex,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                    }}
                  >
                    THÀNH VIÊN &amp; CA KHÚC NGẪU NHIÊN ({cortisIndex + 1}/{CORTIS_SPOTLIGHTS.length})
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.4rem',
                      fontWeight: 700,
                      color: '#F7F8FA',
                    }}
                  >
                    {spotlight.memberName} ({spotlight.hangulName}) · &ldquo;{spotlight.songTitle}&rdquo;
                  </div>
                </div>

                <Disc3 size={26} style={{ color: spotlight.accentHex, flexShrink: 0 }} />
              </div>
            </div>

            {/* Member & Song Info Grid */}
            <div className="grid-2" style={{ gap: '12px', marginBottom: '14px' }}>
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '8px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--accent-gold)',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    marginBottom: '6px',
                  }}
                >
                  <User size={14} />
                  <span>Hồ sơ thành viên</span>
                </div>
                <div
                  className="tabular-nums"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '12.5px',
                    color: 'var(--text-muted)',
                    marginBottom: '6px',
                  }}
                >
                  <Calendar size={13} />
                  <span>Sinh: {spotlight.birthDate} · {spotlight.role}</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {spotlight.memberBio}
                </p>
              </div>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '8px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--accent-gold)',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    marginBottom: '6px',
                  }}
                >
                  <Music2 size={14} />
                  <span>Track nổi bật: {spotlight.songTitle}</span>
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    marginBottom: '6px',
                  }}
                >
                  {spotlight.songVibe}
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {spotlight.songNote}
                </p>
              </div>
            </div>

            {/* Member Quick Selector */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                paddingTop: '12px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {CORTIS_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSpotlight(idx)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border:
                        idx === cortisIndex
                          ? '1px solid var(--accent-gold)'
                          : '1px solid var(--border-subtle)',
                      background:
                        idx === cortisIndex ? 'var(--accent-gold-soft)' : 'transparent',
                      color:
                        idx === cortisIndex ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {item.memberName}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className="btn-secondary" onClick={handleNextSpotlight}>
                  <RefreshCw size={14} />
                  <span>Đổi thẻ khác</span>
                </button>
                <button type="button" className="btn-primary" onClick={onClose}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--accent-gold)',
                marginBottom: '12px',
              }}
            >
              <Sparkles size={20} />
              <Heart size={20} />
              <Sparkles size={20} />
            </div>

            <div
              style={{
                fontSize: '12px',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
                marginBottom: '8px',
                fontWeight: 600,
              }}
            >
              MẬT TỊCH 1/5/2011 ĐÃ ĐƯỢC KHAI MỞ
            </div>

            <h2
              id="easter-egg-title"
              style={{
                margin: '0 0 10px',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.95rem, 4vw, 2.6rem)',
                fontWeight: 700,
                color: 'var(--accent-gold)',
                letterSpacing: '0.06em',
              }}
            >
              VY NGÂN CUTIE
            </h2>

            <p style={{ margin: '0 0 20px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              Bạn đã tìm thấy trang bí mật ẩn trong Tàng Kinh Các. Chúc một ngày học tập thật nhiều năng lượng và niềm vui!
            </p>

            <button type="button" className="btn-primary" onClick={onClose}>
              Đóng mật tịch
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
