import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FORMULAS, SUBJECTS } from '../data';
import { SubjectSlug } from '../types/curriculum';
import { normalizeVietnamese } from '../utils/vietnameseSearch';
import { FormulaCard } from '../components/formula/FormulaCard';
import { EmptyState } from '../components/common/EmptyState';

const FORMULA_SUBJECTS: { slug: SubjectSlug | 'all'; label: string }[] = [
  { slug: 'all', label: 'Tất cả môn' },
  { slug: 'toan', label: 'Toán học' },
  { slug: 'vat-li', label: 'Vật lí' },
  { slug: 'hoa-hoc', label: 'Hóa học' },
];

export const FormulaLibraryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubject = (searchParams.get('subject') as SubjectSlug | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedSubject, setSelectedSubject] = useState<SubjectSlug | 'all'>(initialSubject);
  const [query, setQuery] = useState(initialQuery);

  const filteredFormulas = useMemo(() => {
    const q = normalizeVietnamese(query);
    return FORMULAS.filter((f) => {
      const matchSubject = selectedSubject === 'all' || f.subjectSlug === selectedSubject;
      if (!matchSubject) return false;
      if (!q) return true;
      const haystack = normalizeVietnamese(
        `${f.name} ${f.topic} ${f.plainText} ${f.conditions} ${
          SUBJECTS.find((s) => s.slug === f.subjectSlug)?.name ?? ''
        }`
      );
      return haystack.includes(q);
    });
  }, [selectedSubject, query]);

  const handleSubjectChange = (slug: SubjectSlug | 'all') => {
    setSelectedSubject(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('subject');
    else next.set('subject', slug);
    setSearchParams(next);
  };

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Lớp 10 · Kết nối tri thức</span>
          <h1>Thư viện công thức KaTeX</h1>
        </div>
        <span className="tabular-nums" style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
          Hiển thị {filteredFormulas.length} / {FORMULAS.length} công thức
        </span>
      </div>

      <div className="filter-bar">
        <div className="segmented-group segmented-group-light" role="tablist" aria-label="Lọc theo môn">
          {FORMULA_SUBJECTS.map((item) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={selectedSubject === item.slug}
              className={`segment-btn${selectedSubject === item.slug ? ' active' : ''}`}
              onClick={() => handleSubjectChange(item.slug)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="filter-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Lọc nhanh theo tên công thức, chủ đề, đại lượng (vd: côsin, enthalpy, rơi tự do)..."
          aria-label="Lọc công thức"
        />
      </div>

      {filteredFormulas.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredFormulas.map((formula) => (
            <FormulaCard key={formula.id} formula={formula} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Không có công thức phù hợp"
          description="Thử xóa bộ lọc từ khóa hoặc chuyển sang tất cả các môn để xem đầy đủ công thức Lớp 10."
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setQuery('');
                handleSubjectChange('all');
              }}
            >
              Đặt lại bộ lọc
            </button>
          }
        />
      )}
    </div>
  );
};
