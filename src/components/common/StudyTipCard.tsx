import React, { useState } from 'react';
import { Lightbulb, Shuffle } from 'lucide-react';
import { STUDY_TIPS, StudyTip } from '../../data/studyTips';
import { useStudyAudio } from '../../context/AudioContext';

export const StudyTipCard: React.FC = () => {
  const { playChime } = useStudyAudio();
  const [tipIndex, setTipIndex] = useState<number>(() =>
    Math.floor(Math.random() * STUDY_TIPS.length)
  );

  const currentTip: StudyTip = STUDY_TIPS[tipIndex] ?? STUDY_TIPS[0];

  const handleNextRandomTip = () => {
    playChime();
    if (STUDY_TIPS.length <= 1) return;
    let next = Math.floor(Math.random() * STUDY_TIPS.length);
    while (next === tipIndex) {
      next = Math.floor(Math.random() * STUDY_TIPS.length);
    }
    setTipIndex(next);
  };

  return (
    <div
      className="library-card"
      style={{
        justifyContent: 'space-between',
        gap: '16px',
        height: '100%',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <span className="status-label" style={{ color: 'var(--accent-gold)' }}>
            <Lightbulb size={15} />
            <span>Mẹo học tập · {currentTip.category}</span>
          </span>
          <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            #{tipIndex + 1}/{STUDY_TIPS.length}
          </span>
        </div>

        <h3 className="card-title" style={{ fontSize: '1.45rem', marginBottom: '10px' }}>
          {currentTip.title}
        </h3>
        <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', fontSize: '14.5px' }}>
          {currentTip.tip}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingTop: '14px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <span style={{ fontSize: '13px', color: 'var(--text-muted)', flex: '1 1 220px' }}>
          {currentTip.actionHint}
        </span>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleNextRandomTip}
        >
          <Shuffle size={14} />
          <span>Đổi mẹo khác</span>
        </button>
      </div>
    </div>
  );
};
