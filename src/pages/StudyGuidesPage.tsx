import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Compass, Lightbulb } from 'lucide-react';
import { STUDY_METHODS, STUDY_TIPS, SUBJECT_STRATEGIES } from '../data';
import { SubjectSlug } from '../types/curriculum';
import { StudyTipCard } from '../components/common/StudyTipCard';

const STRATEGY_TABS: { slug: SubjectSlug | 'all'; label: string }[] = [
  { slug: 'all', label: 'Tất cả môn' },
  { slug: 'toan', label: 'Toán học' },
  { slug: 'vat-li', label: 'Vật lí' },
  { slug: 'hoa-hoc', label: 'Hóa học' },
  { slug: 'ngu-van', label: 'Ngữ văn' },
  { slug: 'tieng-anh', label: 'Tiếng Anh' },
];

export const StudyGuidesPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectSlug | 'all'>('all');
  const [tipCategory, setTipCategory] = useState<string>('all');

  const tipCategories = useMemo(() => {
    const unique = Array.from(new Set(STUDY_TIPS.map((t) => t.category)));
    return ['all', ...unique];
  }, []);

  const visibleStrategies = useMemo(() => {
    if (selectedSubject === 'all') return SUBJECT_STRATEGIES;
    return SUBJECT_STRATEGIES.filter((s) => s.slug === selectedSubject);
  }, [selectedSubject]);

  const visibleTips = useMemo(() => {
    if (tipCategory === 'all') return STUDY_TIPS;
    return STUDY_TIPS.filter((t) => t.category === tipCategory);
  }, [tipCategory]);

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Phương pháp học khoa học · Lớp 10</span>
          <h1>Mẹo &amp; Cách học hiệu quả</h1>
        </div>
        <Link to="/cong-thuc" className="btn-secondary">
          <span>Tra công thức suy ra</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Top Row: Random Tip + Quick Guide */}
      <div className="grid-2" style={{ marginBottom: '36px', alignItems: 'stretch' }}>
        <StudyTipCard />

        <div className="lesson-block" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <div className="status-label" style={{ color: 'var(--accent-gold)', marginBottom: '10px' }}>
              <Compass size={15} />
              <span>Lộ trình tự học 3 bước trên Tàng Kinh Các</span>
            </div>
            <h2 style={{ marginBottom: '10px' }}>Học ít nhưng chắc bản chất</h2>
            <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', fontSize: '14.5px' }}>
              <li>
                <strong>Hiểu khung bài:</strong> Đọc mục <em>Trọng tâm kiến thức</em> và <em>Tóm tắt lý thuyết</em> (10–15 phút).
              </li>
              <li>
                <strong>Suy luận công thức:</strong> Mở phần <em>Công thức suy ra &amp; Hệ quả</em> để hiểu cách biến đổi thay vì học thuộc máy móc.
              </li>
              <li>
                <strong>Kiểm chứng ngay:</strong> Thử thay số ở máy tính nhỏ và tự trả lời câu hỏi trắc nghiệm cuối bài.
              </li>
            </ol>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
            <Link to="/mon/toan" className="btn-primary">
              Bắt đầu từ Toán 10
            </Link>
            <Link to="/goc-hoc-tap" className="btn-secondary">
              Mở Góc học tập
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Core Scientific Study Methods */}
      <section style={{ marginBottom: '44px' }}>
        <div className="section-heading">
          <div>
            <span className="section-kicker">Nền tảng ghi nhớ sâu</span>
            <h2>4 Phương pháp học khoa học</h2>
          </div>
        </div>

        <div className="grid-2">
          {STUDY_METHODS.map((method, idx) => (
            <article key={method.id} className="library-card">
              <div>
                <div className="meta-row" style={{ marginBottom: '6px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                    0{idx + 1}. {method.subtitle}
                  </span>
                </div>
                <h3 className="card-title">{method.title}</h3>
                <p className="card-desc">{method.summary}</p>
                <ul style={{ margin: '0 0 14px', paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {method.steps.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ul>
              </div>
              <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                <strong>Phù hợp nhất cho:</strong> {method.bestFor}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Subject-specific Study Strategies */}
      <section style={{ marginBottom: '44px' }}>
        <div className="section-heading">
          <div>
            <span className="section-kicker">Chiến lược theo bộ môn</span>
            <h2>Cách học từng môn Lớp 10</h2>
          </div>

          <div className="segmented-group segmented-group-light" role="tablist" aria-label="Chọn môn học">
            {STRATEGY_TABS.map((tab) => (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={selectedSubject === tab.slug}
                className={`segment-btn${selectedSubject === tab.slug ? ' active' : ''}`}
                onClick={() => setSelectedSubject(tab.slug)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {visibleStrategies.map((st) => (
            <article key={st.slug} className="lesson-block" style={{ marginBottom: 0 }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '10px',
                }}
              >
                <div>
                  <span className="status-label" style={{ color: 'var(--accent-gold)', marginBottom: '4px' }}>
                    <BookOpenCheck size={14} />
                    <span>Chiến lược bộ môn</span>
                  </span>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
                    {st.subjectName}
                  </h3>
                </div>
                <Link to={`/mon/${st.slug}`} className="btn-secondary">
                  <span>Vào môn {st.subjectName}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)' }}>
                <strong>Tư duy cốt lõi:</strong> {st.coreMindset}
              </p>

              <div className="formula-detail-grid" style={{ marginTop: 0 }}>
                <div className="detail-block">
                  <h4>Thói quen nên duy trì hàng tuần</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {st.weeklyRoutine.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-block">
                  <h4>Sai lầm cần tránh</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {st.avoidPitfalls.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Complete Browseable Tip Archive */}
      <section>
        <div className="section-heading">
          <div>
            <span className="section-kicker">Tổng hợp {STUDY_TIPS.length} mẹo nhanh</span>
            <h2>Kho mẹo học tập</h2>
          </div>

          <select
            className="filter-select"
            value={tipCategory}
            onChange={(e) => setTipCategory(e.target.value)}
            aria-label="Lọc mẹo theo chủ đề"
          >
            {tipCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'Tất cả chủ đề' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="grid-3">
          {visibleTips.map((tip) => (
            <article key={tip.id} className="library-card">
              <div>
                <div className="status-label" style={{ color: 'var(--accent-gold)', marginBottom: '8px' }}>
                  <Lightbulb size={14} />
                  <span>{tip.category}</span>
                </div>
                <h3 className="card-title" style={{ fontSize: '1.2rem' }}>
                  {tip.title}
                </h3>
                <p className="card-desc">{tip.tip}</p>
              </div>
              <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                {tip.actionHint}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
