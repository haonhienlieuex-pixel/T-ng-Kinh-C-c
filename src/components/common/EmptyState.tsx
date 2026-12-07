import React from 'react';
import { BookOpenCheck } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, action }) => {
  return (
    <div
      className="lesson-block"
      style={{
        textAlign: 'center',
        padding: '44px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <BookOpenCheck size={32} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
      <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>{title}</h3>
      <p style={{ margin: 0, maxWidth: '46ch', color: 'var(--text-muted)', fontSize: '14px' }}>
        {description}
      </p>
      {action ? <div style={{ marginTop: '8px' }}>{action}</div> : null}
    </div>
  );
};
