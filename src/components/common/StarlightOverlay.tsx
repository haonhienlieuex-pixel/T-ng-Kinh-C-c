import React from 'react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  isCross?: boolean;
}

const STARS: StarSpec[] = [
  { id: 1, left: '6%', top: '16%', size: 3, delay: '0s', duration: '3.4s' },
  { id: 2, left: '14%', top: '72%', size: 2.5, delay: '1.1s', duration: '4.1s' },
  { id: 3, left: '22%', top: '28%', size: 8, delay: '0.5s', duration: '3.8s', isCross: true },
  { id: 4, left: '34%', top: '12%', size: 2.5, delay: '1.9s', duration: '3.2s' },
  { id: 5, left: '43%', top: '82%', size: 3, delay: '0.8s', duration: '4.4s' },
  { id: 6, left: '49%', top: '24%', size: 7, delay: '2.1s', duration: '3.9s', isCross: true },
  { id: 7, left: '58%', top: '14%', size: 2.5, delay: '0.3s', duration: '3.6s' },
  { id: 8, left: '66%', top: '66%', size: 3, delay: '1.4s', duration: '4.2s' },
  { id: 9, left: '75%', top: '18%', size: 9, delay: '0.9s', duration: '3.7s', isCross: true },
  { id: 10, left: '84%', top: '42%', size: 2.5, delay: '2.4s', duration: '3.5s' },
  { id: 11, left: '91%', top: '22%', size: 3, delay: '1.6s', duration: '4.0s' },
  { id: 12, left: '94%', top: '76%', size: 7, delay: '0.2s', duration: '3.9s', isCross: true },
];

export const StarlightOverlay: React.FC<{ variant?: 'hero' | 'global' }> = ({
  variant = 'hero',
}) => {
  return (
    <div
      className={variant === 'global' ? 'starlight-global' : 'starlight-hero'}
      aria-hidden="true"
    >
      {STARS.map((star) =>
        star.isCross ? (
          <svg
            key={star.id}
            className="star-twinkle"
            viewBox="0 0 16 16"
            width={star.size + 4}
            height={star.size + 4}
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            <path
              d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
              fill="#D9BC83"
            />
          </svg>
        ) : (
          <span
            key={star.id}
            className="star-twinkle star-dot"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        )
      )}
    </div>
  );
};
