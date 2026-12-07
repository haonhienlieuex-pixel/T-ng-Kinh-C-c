import React, { useState } from 'react';
import { Headphones, Music, Volume2, VolumeX, X } from 'lucide-react';
import { useStudyAudio } from '../../context/AudioContext';
import { AmbientTrackId } from '../../utils/soundEngine';

const TRACKS: { id: AmbientTrackId; label: string; desc: string }[] = [
  { id: 'off', label: 'Tắt nhạc nền', desc: 'Yên tĩnh hoàn toàn' },
  { id: 'piano', label: 'Đêm Tàng Kinh Các', desc: 'Piano nhẹ chậm rãi' },
  { id: 'rain', label: 'Mưa rơi hiên sách', desc: 'Tiếng mưa dịu nhẹ' },
  { id: 'focus', label: 'Tập trung Alpha', desc: 'Âm nền sóng tĩnh tâm' },
];

export const StudyAudioDock: React.FC = () => {
  const { sfxEnabled, setSfxEnabled, musicTrack, setMusicTrack, volume, setVolume, playClick } =
    useStudyAudio();
  const [open, setOpen] = useState(false);

  const currentTrackLabel =
    TRACKS.find((t) => t.id === musicTrack)?.label ?? 'Âm thanh học tập';

  return (
    <div className="audio-dock-wrap">
      {open && (
        <div
          className="audio-dock-panel"
          role="dialog"
          aria-label="Tùy chỉnh nhạc nền và âm thanh"
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
              <Headphones size={18} style={{ color: 'var(--accent-gold)' }} />
              <span>Âm thanh khi học</span>
            </div>
            <button
              type="button"
              onClick={() => {
                playClick();
                setOpen(false);
              }}
              aria-label="Đóng bảng âm thanh"
              style={{
                background: 'none',
                border: '1px solid var(--border-subtle)',
                borderRadius: '6px',
                width: '30px',
                height: '30px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={15} />
            </button>
          </div>

          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-gold)', marginBottom: '8px' }}>
            Nhạc nền tập trung
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
            {TRACKS.map((track) => {
              const active = musicTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setMusicTrack(track.id);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: active
                      ? '1px solid var(--accent-gold)'
                      : '1px solid var(--border-subtle)',
                    background: active ? 'var(--accent-gold-soft)' : 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '13px',
                  }}
                >
                  <span style={{ fontWeight: active ? 600 : 500 }}>{track.label}</span>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{track.desc}</span>
                </button>
              );
            })}
          </div>

          <div style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
              <span>Âm lượng nhạc nền</span>
              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Âm lượng nhạc nền"
              style={{ width: '100%' }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '10px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 500 }}>Hiệu ứng âm thanh (SFX)</span>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const next = !sfxEnabled;
                setSfxEnabled(next);
                if (next) playClick();
              }}
              aria-pressed={sfxEnabled}
            >
              {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{sfxEnabled ? 'Đang bật' : 'Đã tắt'}</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="audio-dock-trigger"
        onClick={() => {
          playClick();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
      >
        <Music size={15} style={{ color: 'var(--accent-gold)' }} />
        <span style={{ whiteSpace: 'nowrap' }}>
          {musicTrack === 'off' ? 'Nhạc nền & SFX' : currentTrackLabel}
        </span>
      </button>
    </div>
  );
};
