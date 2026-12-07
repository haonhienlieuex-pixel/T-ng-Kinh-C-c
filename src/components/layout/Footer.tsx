import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppUi } from '../../context/AppUiContext';
import { useStudyAudio } from '../../context/AudioContext';

export const Footer: React.FC = () => {
  const { replayIntro, openEasterEgg } = useAppUi();
  const { playClick } = useStudyAudio();
  const creditClicksRef = useRef(0);
  const creditTimerRef = useRef<number | null>(null);
  const sigClicksRef = useRef(0);
  const sigTimerRef = useRef<number | null>(null);

  const handleCreditClick = () => {
    playClick();
    creditClicksRef.current += 1;
    if (creditTimerRef.current) {
      window.clearTimeout(creditTimerRef.current);
    }
    if (creditClicksRef.current >= 3) {
      creditClicksRef.current = 0;
      openEasterEgg('vy-ngan');
      return;
    }
    creditTimerRef.current = window.setTimeout(() => {
      creditClicksRef.current = 0;
    }, 1800);
  };

  const handleSignatureClick = () => {
    playClick();
    sigClicksRef.current += 1;
    if (sigTimerRef.current) {
      window.clearTimeout(sigTimerRef.current);
    }
    if (sigClicksRef.current >= 3) {
      sigClicksRef.current = 0;
      openEasterEgg('cortis');
      return;
    }
    sigTimerRef.current = window.setTimeout(() => {
      sigClicksRef.current = 0;
    }, 1800);
  };

  return (
    <footer className="site-footer" style={{ position: 'relative', zIndex: 2 }}>
      <div className="container footer-grid">
        <div>
          <h3 className="footer-heading">TÀNG KINH CÁC</h3>
          <p style={{ margin: '0 0 12px', color: '#D4DCE8', maxWidth: '48ch' }}>
            Thư viện tri thức số THPT – Tích lũy tri thức, khai mở tương lai. Học liệu trọng tâm bám sát bộ sách Kết nối tri thức với cuộc sống (Lớp 10, sẵn sàng mở rộng Lớp 11–12).
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px',
              fontSize: '12.5px',
              color: '#98A6BA',
            }}
          >
            <span>© {new Date().getFullYear()} Tàng Kinh Các</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleCreditClick}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#D9BC83',
                fontWeight: 600,
                fontSize: '12.5px',
                cursor: 'pointer',
              }}
            >
              by Hưngg
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleSignatureClick}
              className="tabular-nums"
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#D4DCE8',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              23 · 1/5/2026
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={replayIntro}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#D4DCE8',
                fontSize: '12.5px',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Xem lại Intro
            </button>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Môn học Lớp 10</h4>
          <ul className="footer-links">
            <li><Link to="/mon/toan">Toán học 10</Link></li>
            <li><Link to="/mon/vat-li">Vật lí 10</Link></li>
            <li><Link to="/mon/hoa-hoc">Hóa học 10</Link></li>
            <li><Link to="/mon/ngu-van">Ngữ văn 10</Link></li>
            <li><Link to="/mon/tieng-anh">Tiếng Anh 10 (Global Success)</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Kho tàng &amp; Học tập</h4>
          <ul className="footer-links">
            <li><Link to="/cong-thuc">Thư viện công thức KaTeX</Link></li>
            <li><Link to="/cach-hoc">Mẹo &amp; Cách học hiệu quả</Link></li>
            <li><Link to="/hoc-lieu">Kho tàng website học tập</Link></li>
            <li><Link to="/goc-hoc-tap">Góc học tập &amp; Ghi chú</Link></li>
            <li><Link to="/tim-kiem">Tìm kiếm toàn văn</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
