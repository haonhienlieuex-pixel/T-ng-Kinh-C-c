import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  BookMarked,
  ExternalLink,
  Feather,
  FlaskConical,
  Languages,
  Sigma,
} from 'lucide-react';
import { FORMULAS, GRADES, LESSONS, RESOURCES, SUBJECTS } from '../data';
import { GradeId, Subject } from '../types/curriculum';
import { GlobalSearchBar } from '../components/search/GlobalSearchBar';
import { VerificationBadge } from '../components/common/VerificationBadge';
import { MathFormula } from '../components/common/MathFormula';
import { StudyTipCard } from '../components/common/StudyTipCard';
import { StarlightOverlay } from '../components/common/StarlightOverlay';
import { useStudySpace } from '../context/StudySpaceContext';
import { useStudyAudio } from '../context/AudioContext';

const SUBJECT_ICONS: Record<Subject['iconName'], React.ComponentType<{ size?: number }>> = {
  sigma: Sigma,
  atom: Atom,
  flask: FlaskConical,
  feather: Feather,
  languages: Languages,
};

export const HomePage: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<GradeId>('grade-10');
  const [highlightTab, setHighlightTab] = useState<'lessons' | 'formulas'>('lessons');
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [stemImgErr, setStemImgErr] = useState(false);
  const [litImgErr, setLitImgErr] = useState(false);
  const { completedLessonIds, savedFormulaIds, savedLessonIds } = useStudySpace();
  const { playClick } = useStudyAudio();

  const currentGrade = GRADES.find((g) => g.id === selectedGrade) ?? GRADES[0];
  const featuredLessons = LESSONS.slice(0, 3);
  const featuredFormulas = FORMULAS.slice(0, 3);
  const featuredArchives = RESOURCES.slice(0, 4);

  return (
    <div>
      {/* 1. Hero & Search */}
      <section className="hero-section" style={{ overflow: 'hidden' }}>
        <StarlightOverlay variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-split">
            <div className="hero-content">
              <div className="hero-kicker">
                Thư viện tri thức số THPT · {currentGrade.textbookSeries}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: '14px',
                  marginBottom: '6px',
                }}
              >
                <h1 className="hero-title" style={{ marginBottom: 0 }}>
                  Tàng Kinh Các
                </h1>
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
                    fontWeight: 700,
                    color: '#D9BC83',
                    letterSpacing: '0.06em',
                    padding: '3px 12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(217, 188, 131, 0.45)',
                    background: 'rgba(217, 188, 131, 0.1)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Hưng · 23 · 1/5/2026
                </span>
              </div>
              <p className="hero-tagline">Tích lũy tri thức – Khai mở tương lai</p>
              <p className="hero-desc">
                Tra cứu nhanh lý thuyết trọng tâm, công thức KaTeX tương tác và kho tàng học liệu chuẩn mực cho học sinh THPT.
              </p>

              <div style={{ marginBottom: '20px' }}>
                <div className="segmented-group" role="group" aria-label="Chọn khối lớp">
                  {GRADES.map((grade) => (
                    <button
                      key={grade.id}
                      type="button"
                      className={`segment-btn${selectedGrade === grade.id ? ' active' : ''}`}
                      onClick={() => {
                        if (grade.isAvailable) {
                          playClick();
                          setSelectedGrade(grade.id);
                        }
                      }}
                      disabled={!grade.isAvailable}
                      title={
                        grade.isAvailable
                          ? `${grade.name} – Đã mở`
                          : `${grade.name} – Đang chuẩn bị dữ liệu`
                      }
                    >
                      <span>{grade.name}</span>
                      {!grade.isAvailable && (
                        <span style={{ fontSize: '11px', opacity: 0.8 }}>· Sắp ra mắt</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <GlobalSearchBar />
            </div>

            <div className="hero-media-frame">
              {!heroImgErr ? (
                <img
                  src="/src/assets/images/hero_tang_kinh_cac_1796662138157.jpg"
                  alt="Không gian học thuật Tàng Kinh Các"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgErr(true)}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '290px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background:
                      'radial-gradient(circle at 30% 30%, rgba(217,188,131,0.2), transparent 60%)',
                  }}
                >
                  <BookMarked size={48} style={{ color: 'var(--color-gold)' }} />
                </div>
              )}
              <div className="hero-media-scrim" />
              <div
                className="tabular-nums"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '16px',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  background: 'rgba(16, 29, 50, 0.84)',
                  border: '1px solid rgba(217, 188, 131, 0.55)',
                  color: '#D9BC83',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                by Hưng · 23
              </div>
              <div className="hero-media-caption">
                <span>Khối 10 · 5 môn học cốt lõi</span>
                <span className="tabular-nums" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
                  {LESSONS.length} bài · {FORMULAS.length} công thức
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 5 Subject Portals (Clean, low-clutter cards) */}
      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Khung chương trình Lớp 10</span>
            <h2>Chọn môn học</h2>
          </div>
          <Link to="/goc-hoc-tap" className="btn-secondary">
            <span>
              Góc học tập ({completedLessonIds.length} xong · {savedLessonIds.length + savedFormulaIds.length} lưu)
            </span>
          </Link>
        </div>

        <div className="grid-5">
          {SUBJECTS.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.iconName];
            return (
              <Link key={subject.id} to={`/mon/${subject.slug}`} className="library-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '12px',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Icon size={22} />
                    <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      {subject.englishName}
                    </span>
                  </div>
                  <h3 className="card-title">{subject.name}</h3>
                  <p className="card-desc" style={{ fontSize: '13px', marginBottom: '10px' }}>
                    {subject.volumeNote}
                  </p>
                </div>

                <div
                  style={{
                    fontSize: '12.5px',
                    fontWeight: 600,
                    color: 'var(--accent-gold)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span>Vào môn học</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Illustrated Academic Tracks + Random Study Tip */}
      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Minh họa &amp; Phương pháp</span>
            <h2>Chuyên đề trực quan &amp; Mẹo học tập</h2>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          {/* Left: 2 Illustrated Thematic Entry Cards */}
          <div className="grid-2" style={{ gap: '16px' }}>
            <Link
              to="/cong-thuc"
              className="library-card"
              style={{ padding: 0, overflow: 'hidden', justifyContent: 'space-between' }}
            >
              <div style={{ height: '150px', overflow: 'hidden', background: '#0B1526' }}>
                {!stemImgErr ? (
                  <img
                    src="/src/assets/images/illus_stem_science_1796662651196.jpg"
                    alt="Minh họa Toán học, Vật lí và Hóa học"
                    referrerPolicy="no-referrer"
                    onError={() => setStemImgErr(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : null}
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: '12px', color: 'var(--accent-gold)', fontWeight: 600, marginBottom: '4px' }}>
                  Toán · Vật lí · Hóa học
                </div>
                <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '6px' }}>
                  Thư viện công thức KaTeX
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                  Tra cứu công thức kèm máy tính thử nghiệm trực tiếp.
                </p>
              </div>
            </Link>

            <Link
              to="/mon/ngu-van"
              className="library-card"
              style={{ padding: 0, overflow: 'hidden', justifyContent: 'space-between' }}
            >
              <div style={{ height: '150px', overflow: 'hidden', background: '#0B1526' }}>
                {!litImgErr ? (
                  <img
                    src="/src/assets/images/illus_literature_archive_1796662651667.jpg"
                    alt="Minh họa Ngữ văn và Tiếng Anh"
                    referrerPolicy="no-referrer"
                    onError={() => setLitImgErr(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : null}
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: '12px', color: 'var(--accent-gold)', fontWeight: 600, marginBottom: '4px' }}>
                  Ngữ văn · Tiếng Anh
                </div>
                <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '6px' }}>
                  Tác phẩm &amp; Ngôn ngữ
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                  Phân tích văn bản, ngữ pháp và bài tự luyện nhanh.
                </p>
              </div>
            </Link>
          </div>

          {/* Right: Random Study Tip */}
          <StudyTipCard />
        </div>
      </section>

      {/* 4. Unified Tabbed Highlights (Decluttered: Lessons OR Formulas) */}
      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Nội dung trọng tâm</span>
            <h2>Khám phá nhanh</h2>
          </div>

          <div className="segmented-group segmented-group-light" role="tablist" aria-label="Chuyển mục nổi bật">
            <button
              type="button"
              role="tab"
              aria-selected={highlightTab === 'lessons'}
              className={`segment-btn${highlightTab === 'lessons' ? ' active' : ''}`}
              onClick={() => setHighlightTab('lessons')}
            >
              Bài học tiêu biểu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={highlightTab === 'formulas'}
              className={`segment-btn${highlightTab === 'formulas' ? ' active' : ''}`}
              onClick={() => setHighlightTab('formulas')}
            >
              Công thức cốt lõi
            </button>
          </div>
        </div>

        {highlightTab === 'lessons' ? (
          <div className="grid-3">
            {featuredLessons.map((lesson) => {
              const subjectName =
                SUBJECTS.find((s) => s.slug === lesson.subjectSlug)?.name ?? lesson.subjectSlug;
              return (
                <Link key={lesson.id} to={`/bai-hoc/${lesson.id}`} className="library-card">
                  <div>
                    <div className="meta-row" style={{ marginBottom: '8px' }}>
                      <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                        {subjectName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{lesson.estimatedMinutes} phút</span>
                    </div>
                    <h3 className="card-title">{lesson.title}</h3>
                    <p className="card-desc">{lesson.keyConcepts[0]}</p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <VerificationBadge status={lesson.status} />
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--accent-gold)' }}>
                      Xem bài →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid-3">
            {featuredFormulas.map((formula) => {
              const subjectName =
                SUBJECTS.find((s) => s.slug === formula.subjectSlug)?.name ?? formula.subjectSlug;
              return (
                <Link
                  key={formula.id}
                  to={`/cong-thuc?q=${encodeURIComponent(formula.name)}`}
                  className="library-card"
                >
                  <div>
                    <div className="meta-row" style={{ marginBottom: '6px' }}>
                      <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                        {subjectName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formula.topic}</span>
                    </div>
                    <h3 className="card-title">{formula.name}</h3>
                  </div>

                  <div className="formula-math-box" style={{ margin: '10px 0 12px', padding: '14px 10px' }}>
                    <MathFormula latex={formula.latex} displayMode />
                  </div>

                  <div className="meta-row">
                    <span>{formula.conditions}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Curated Learning Websites & Archives */}
      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Kho tàng tri thức mở</span>
            <h2>Website học tập &amp; Kho tàng gợi ý</h2>
          </div>
          <Link to="/hoc-lieu" className="btn-secondary">
            <span>Xem tất cả {RESOURCES.length} kho tàng</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-2">
          {featuredArchives.map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="library-card"
            >
              <div>
                <div className="meta-row" style={{ marginBottom: '6px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {res.provider}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="status-label status-verified">Miễn phí</span>
                </div>
                <h3 className="card-title">{res.title}</h3>
                <p className="card-desc" style={{ marginBottom: '8px' }}>
                  {res.description}
                </p>
              </div>
              <div
                style={{
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: 'var(--accent-gold)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <span>Mở website</span>
                <ExternalLink size={13} />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
