import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CHAPTERS, FORMULAS, LESSONS, RESOURCES, SUBJECTS } from '../data';
import { searchCurriculum, SearchHit, SearchResultType } from '../utils/vietnameseSearch';
import { GlobalSearchBar } from '../components/search/GlobalSearchBar';
import { EmptyState } from '../components/common/EmptyState';

const FILTER_TYPES: { key: SearchResultType | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'lesson', label: 'Bài học' },
  { key: 'formula', label: 'Công thức' },
  { key: 'chapter', label: 'Chương' },
  { key: 'subject', label: 'Môn học' },
  { key: 'resource', label: 'Học liệu' },
];

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [typeFilter, setTypeFilter] = useState<SearchResultType | 'all'>('all');

  const hits = useMemo(() => {
    return searchCurriculum(query, {
      subjects: SUBJECTS,
      chapters: CHAPTERS,
      lessons: LESSONS,
      formulas: FORMULAS,
      resources: RESOURCES,
    });
  }, [query]);

  const visibleHits = useMemo(() => {
    if (typeFilter === 'all') return hits;
    return hits.filter((h) => h.type === typeFilter);
  }, [hits, typeFilter]);

  const typeLabel = (t: SearchHit['type']) =>
    FILTER_TYPES.find((f) => f.key === t)?.label ?? t;

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Tìm kiếm không dấu tiếng Việt</span>
          <h1>Kết quả tìm kiếm</h1>
        </div>
        {query && (
          <span className="tabular-nums" style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
            Tìm thấy {visibleHits.length} kết quả cho “{query}”
          </span>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <GlobalSearchBar initialQuery={query} />
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div className="segmented-group segmented-group-light" role="tablist" aria-label="Lọc loại kết quả">
          {FILTER_TYPES.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={typeFilter === t.key}
              className={`segment-btn${typeFilter === t.key ? ' active' : ''}`}
              onClick={() => setTypeFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {!query.trim() ? (
        <EmptyState
          title="Nhập từ khóa để tra cứu"
          description="Bạn có thể gõ có dấu hoặc không dấu, ví dụ: 'dinh li cosin', 'menh de', 'enthalpy', 'nguyen trai'."
        />
      ) : visibleHits.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {visibleHits.map((hit) => (
            <Link
              key={`${hit.type}-${hit.id}`}
              to={hit.url}
              className="library-card"
              style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="meta-row" style={{ marginBottom: '4px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {typeLabel(hit.type)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{hit.subtitle}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.15rem', fontFamily: 'var(--font-serif)' }}>
                  {hit.title}
                </div>
              </div>
              <ArrowRight size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title={`Không tìm thấy kết quả cho “${query}”`}
          description="Thử dùng từ khóa ngắn hơn hoặc chuyển sang bộ lọc Tất cả."
          action={
            <Link to="/cong-thuc" className="btn-secondary">
              Duyệt thư viện công thức
            </Link>
          }
        />
      )}
    </div>
  );
};
