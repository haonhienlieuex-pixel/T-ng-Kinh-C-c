import React, { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAppUi } from '../../context/AppUiContext';
import { useStudyAudio } from '../../context/AudioContext';
import { Emblem } from '../common/Emblem';

const NAV_ITEMS = [
  { to: '/mon/toan', label: 'Môn học', end: false },
  { to: '/cong-thuc', label: 'Công thức', end: false },
  { to: '/cach-hoc', label: 'Cách học', end: false },
  { to: '/hoc-lieu', label: 'Học liệu', end: false },
  { to: '/goc-hoc-tap', label: 'Góc học tập', end: false },
];

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { openEasterEgg } = useAppUi();
  const { playClick } = useStudyAudio();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const clickCountRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const handleEmblemTap = () => {
    clickCountRef.current += 1;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      openEasterEgg('vy-ngan');
      return;
    }
    timerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 2200);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-link"
          onClick={() => {
            setDrawerOpen(false);
            handleEmblemTap();
          }}
        >
          <Emblem size={28} />
          <span className="brand-name">TÀNG KINH CÁC</span>
        </Link>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={playClick}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              playClick();
              toggleTheme();
            }}
            aria-label={theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng'}</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-drawer${drawerOpen ? ' open' : ''}`} aria-label="Menu di động">
        <NavLink
          to="/"
          end
          onClick={() => setDrawerOpen(false)}
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
        >
          Trang chủ
        </NavLink>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
