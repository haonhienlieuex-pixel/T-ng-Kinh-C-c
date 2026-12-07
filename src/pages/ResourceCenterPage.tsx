import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { RESOURCES, SUBJECTS } from '../data';
import { ResourceCategory, SubjectSlug } from '../types/curriculum';
import { normalizeVietnamese } from '../utils/vietnameseSearch';
import { EmptyState } from '../components/common/EmptyState';

const CATEGORY_LABELS: Record<ResourceCategory | 'all', string> = {
  all: 'Tất cả danh mục',
  'website-mien-phi': 'Website học miễn phí',
  'tai-lieu-tham-khao': 'SGK & Tài liệu tham khảo',
  'cong-cu-hoc-tap': 'Công cụ trực quan',
  'de-luyen-tap': 'Đề & Bài luyện tập',
  'nguon-huu-ich': 'Từ điển & Nguồn hữu ích',
};

export const ResourceCenterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all');
  const [subject, setSubject] = useState<SubjectSlug | 'all'>('all');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(query);
    return RESOURCES.filter((res) => {
      if (category !== 'all' && res.category !== category) return false;
      if (subject !== 'all' && !res.subjects.includes('all') && !res.subjects.includes(subject)) {
        return false;
      }
      if (!q) return true;
      return normalizeVietnamese(`${res.title} ${res.description} ${res.provider}`).includes(q);
    });
  }, [category, subject, query]);

  return (
    <div className="container page-section">
      <div className="lesson-block vault-banner">
        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span className="section-kicker">Kho tàng tri thức mở · Miễn phí</span>
          <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}>
            Trung tâm học liệu &amp; Kho tàng THPT
          </h1>
          <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', fontSize: '14.5px', maxWidth: '56ch' }}>
            Tuyển chọn các website chính thống, phòng thí nghiệm ảo, công cụ vẽ đồ thị và kho sách điện tử giúp bạn tự học hiệu quả mọi lúc.
          </p>
          <span className="tabular-nums" style={{ fontSize: '13px', color: 'var(--accent-gold)', fontWeight: 600 }}>
            Đang hiển thị {filtered.length} / {RESOURCES.length} nguồn học liệu tin cậy
          </span>
        </div>
        <div style={{ minHeight: '170px', background: '#0B1526', overflow: 'hidden' }}>
          <img
            src="/src/assets/images/illus_knowledge_vault_1796662651818.jpg"
            alt="Kho tàng học liệu mở Tàng Kinh Các"
            referrerPolicy="no-referrer"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>

      <div className="filter-bar">
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value as ResourceCategory | 'all')}
          aria-label="Lọc theo danh mục"
        >
          {(Object.keys(CATEGORY_LABELS) as (ResourceCategory | 'all')[]).map((key) => (
            <option key={key} value={key}>
              {CATEGORY_LABELS[key]}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={subject}
          onChange={(e) => setSubject(e.target.value as SubjectSlug | 'all')}
          aria-label="Lọc theo môn học"
        >
          <option value="all">Tất cả môn học</option>
          {SUBJECTS.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="search"
          className="filter-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo tên công cụ, nhà cung cấp (vd: GeoGebra, PhET, Hành trang số)..."
          aria-label="Tìm học liệu"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid-2">
          {filtered.map((res) => {
            const subjectLabels = res.subjects.includes('all')
              ? 'Tất cả môn'
              : res.subjects
                  .map((slug) => SUBJECTS.find((s) => s.slug === slug)?.name ?? slug)
                  .join(', ');

            return (
              <article key={res.id} className="library-card">
                <div>
                  <div className="meta-row" style={{ marginBottom: '6px' }}>
                    <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                      {CATEGORY_LABELS[res.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{res.provider}</span>
                    {res.isFree && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="status-label status-verified">Miễn phí</span>
                      </>
                    )}
                  </div>
                  <h2 className="card-title">{res.title}</h2>
                  <p className="card-desc">{res.description}</p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                    Phù hợp: {subjectLabels}
                  </span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Truy cập</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="Không tìm thấy học liệu phù hợp"
          description="Hãy thử thay đổi danh mục hoặc từ khóa tìm kiếm."
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setCategory('all');
                setSubject('all');
                setQuery('');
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
