import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { CHAPTERS, FORMULAS, LESSONS, RESOURCES, SUBJECTS } from '../../data';
import { normalizeVietnamese, searchCurriculum, SearchHit } from '../../utils/vietnameseSearch';
import { EasterEggKind, useAppUi } from '../../context/AppUiContext';
import { useStudyAudio } from '../../context/AudioContext';

interface GlobalSearchBarProps {
  initialQuery?: string;
  placeholder?: string;
}

const TYPE_LABEL: Record<SearchHit['type'], string> = {
  lesson: 'Bài học',
  formula: 'Công thức',
  chapter: 'Chương',
  subject: 'Môn học',
  resource: 'Học liệu',
};

function detectSecretPhrase(raw: string): EasterEggKind | null {
  const compact = raw.trim().replace(/\s+/g, '');
  if (compact === '1/5/2011' || compact === '01/05/2011' || compact === '1-5-2011') {
    return 'vy-ngan';
  }
  const norm = normalizeVietnamese(raw).replace(/\s+/g, '');
  if (norm === 'cortis') return 'cortis';
  return null;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  initialQuery = '',
  placeholder = 'Tìm bài học, công thức (vd: định lí côsin, enthalpy, mệnh đề)...',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [focused, setFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { openEasterEgg } = useAppUi();
  const { playClick } = useStudyAudio();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchCurriculum(query, {
      subjects: SUBJECTS,
      chapters: CHAPTERS,
      lessons: LESSONS,
      formulas: FORMULAS,
      resources: RESOURCES,
    }).slice(0, 7);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    const secret = detectSecretPhrase(query);
    if (secret) {
      openEasterEgg(secret);
      return;
    }
    playClick();
    navigate(`/tim-kiem?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <form className="search-form" onSubmit={handleSubmit} role="search">
        <Search size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} aria-hidden="true" />
        <input
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setFocused(true);
          }}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          aria-label="Tìm kiếm trong thư viện tri thức"
        />
        <button type="submit" className="btn-primary">
          <span>Tìm kiếm</span>
          <ArrowRight size={15} />
        </button>
      </form>

      {focused && suggestions.length > 0 && (
        <div className="search-suggestions" role="listbox" aria-label="Gợi ý tìm kiếm">
          {suggestions.map((hit) => (
            <button
              key={`${hit.type}-${hit.id}`}
              type="button"
              className="suggestion-item"
              onClick={() => {
                playClick();
                setFocused(false);
                navigate(hit.url);
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{hit.title}</div>
                <div className="suggestion-meta">{hit.subtitle}</div>
              </div>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 600,
                  color: 'var(--accent-gold)',
                  whiteSpace: 'nowrap',
                }}
              >
                {TYPE_LABEL[hit.type]}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
