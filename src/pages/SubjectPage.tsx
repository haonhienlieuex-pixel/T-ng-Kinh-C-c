import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import { CHAPTERS, FORMULAS, LESSONS, SUBJECTS } from '../data';
import { SubjectSlug } from '../types/curriculum';
import { VerificationBadge } from '../components/common/VerificationBadge';
import { EmptyState } from '../components/common/EmptyState';
import { MathFormula } from '../components/common/MathFormula';
import { useStudySpace } from '../context/StudySpaceContext';
import { useStudyAudio } from '../context/AudioContext';

export const SubjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isLessonCompleted } = useStudySpace();
  const { playClick } = useStudyAudio();
  const [viewMode, setViewMode] = useState<'chapters' | 'synthesis'>('chapters');

  const subject = SUBJECTS.find((s) => s.slug === (slug as SubjectSlug));

  if (!subject) {
    return (
      <div className="container page-section">
        <EmptyState
          title="Không tìm thấy môn học"
          description="Môn học bạn yêu cầu hiện chưa có trong hệ thống Lớp 10 – Kết nối tri thức."
          action={
            <Link to="/" className="btn-primary">
              Quay về trang chủ
            </Link>
          }
        />
      </div>
    );
  }

  const chapters = CHAPTERS.filter((c) => c.subjectSlug === subject.slug).sort(
    (a, b) => a.order - b.order
  );
  const subjectLessons = LESSONS.filter((l) => l.subjectSlug === subject.slug);
  const subjectFormulas = FORMULAS.filter((f) => f.subjectSlug === subject.slug);

  return (
    <div className="container page-section">
      {/* Subject Segmented Switcher */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        <div className="segmented-group segmented-group-light" role="tablist" aria-label="Chuyển môn học">
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.slug === subject.slug}
              className={`segment-btn${s.slug === subject.slug ? ' active' : ''}`}
              onClick={() => {
                playClick();
                navigate(`/mon/${s.slug}`);
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="segmented-group segmented-group-light" role="tablist" aria-label="Chế độ xem chương trình">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'chapters'}
            className={`segment-btn${viewMode === 'chapters' ? ' active' : ''}`}
            onClick={() => {
              playClick();
              setViewMode('chapters');
            }}
          >
            <Layers size={14} />
            <span>Theo từng chương</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'synthesis'}
            className={`segment-btn${viewMode === 'synthesis' ? ' active' : ''}`}
            onClick={() => {
              playClick();
              setViewMode('synthesis');
            }}
          >
            <BookOpen size={14} />
            <span>Tổng hợp từ đầu → cuối</span>
          </button>
        </div>
      </div>

      {/* Subject Overview Header */}
      <div className="lesson-block" style={{ marginBottom: '28px' }}>
        <div className="meta-row" style={{ marginBottom: '8px' }}>
          <Link to="/" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
            Trang chủ
          </Link>
          <span aria-hidden="true">/</span>
          <span>{subject.textbookTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{subject.volumeNote}</span>
        </div>
        <h1
          style={{
            margin: '0 0 8px',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
          }}
        >
          {subject.name} Lớp 10
        </h1>
        <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)', maxWidth: '72ch' }}>
          {subject.description}
        </p>
        <div className="meta-row">
          <span className="tabular-nums">{chapters.length} chương / bài chủ đề (đủ 100%)</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{subjectLessons.length} chuyên đề tổng hợp lý thuyết</span>
          {subjectFormulas.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <Link
                to={`/cong-thuc?subject=${subject.slug}`}
                style={{ color: 'var(--accent-gold)', fontWeight: 600 }}
              >
                {subjectFormulas.length} công thức liên quan →
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Two-Column Syllabus & Chapters or Full Synthesis */}
      <div className="two-col-layout">
        <aside className="toc-sidebar" aria-label="Mục lục chương">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
            Mục lục chương
          </strong>
          <ul className="toc-list">
            {chapters.map((ch) => (
              <li key={ch.id}>
                <a href={`#${ch.id}`} className="toc-link" onClick={playClick}>
                  {ch.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          {chapters.map((chapter) => {
            const chapterLessons = subjectLessons
              .filter((l) => l.chapterId === chapter.id)
              .sort((a, b) => a.order - b.order);
            const chapterFormulas = subjectFormulas.filter((f) => f.chapterId === chapter.id);

            return (
              <section key={chapter.id} id={chapter.id} className="lesson-block">
                <div className="meta-row" style={{ marginBottom: '6px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {chapter.volume}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Chương {chapter.order}</span>
                </div>
                <h2 style={{ marginBottom: '6px' }}>{chapter.title}</h2>
                <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  {chapter.description}
                </p>

                {viewMode === 'chapters' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {chapterLessons.map((lesson) => {
                      const completed = isLessonCompleted(lesson.id);
                      return (
                        <Link
                          key={lesson.id}
                          to={`/bai-hoc/${lesson.id}`}
                          onClick={playClick}
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '14px 16px',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div style={{ flex: '1 1 280px' }}>
                            <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '4px' }}>
                              {lesson.title}
                            </div>
                            <p
                              style={{
                                margin: '0 0 6px',
                                fontSize: '13px',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {lesson.keyConcepts[0]}
                            </p>
                            <div className="meta-row">
                              <VerificationBadge status={lesson.status} />
                              <span aria-hidden="true">·</span>
                              <span
                                className="tabular-nums"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              >
                                <Clock size={13} />
                                {lesson.estimatedMinutes} phút
                              </span>
                              {completed && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="status-label status-verified">
                                    <CheckCircle2 size={13} />
                                    Đã hoàn thành
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          <span
                            style={{
                              fontSize: '13px',
                              fontWeight: 600,
                              color: 'var(--accent-gold)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <span>Học bài</span>
                            <ArrowRight size={14} />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {chapterLessons.map((lesson) => (
                      <article
                        key={lesson.id}
                        style={{
                          padding: '16px 18px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            marginBottom: '10px',
                          }}
                        >
                          <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text-primary)' }}>
                            {lesson.title}
                          </h3>
                          <Link
                            to={`/bai-hoc/${lesson.id}`}
                            onClick={playClick}
                            style={{
                              fontSize: '12.5px',
                              fontWeight: 600,
                              color: 'var(--accent-gold)',
                            }}
                          >
                            Chi tiết &amp; Trắc nghiệm →
                          </Link>
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                          <strong style={{ fontSize: '13px', color: 'var(--accent-gold)' }}>
                            Ý chính cốt lõi:
                          </strong>
                          <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                            {lesson.keyConcepts.map((kc, idx) => (
                              <li key={idx} style={{ marginBottom: '4px' }}>
                                {kc}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <strong style={{ fontSize: '13px', color: 'var(--accent-gold)' }}>
                            Tổng hợp lý thuyết:
                          </strong>
                          <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                            {lesson.theorySummary.map((line, idx) => (
                              <li key={idx} style={{ marginBottom: '4px' }}>
                                {line}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {lesson.definitions.length > 0 && (
                          <div
                            style={{
                              marginTop: '10px',
                              paddingTop: '10px',
                              borderTop: '1px solid var(--border-subtle)',
                              fontSize: '13px',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {lesson.definitions.map((d) => (
                              <div key={d.term} style={{ marginBottom: '4px' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>{d.term}:</strong>{' '}
                                {d.definition}
                              </div>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}

                    {chapterFormulas.length > 0 && (
                      <div
                        style={{
                          display: 'grid',
                          gap: '10px',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        }}
                      >
                        {chapterFormulas.map((f) => (
                          <div key={f.id} className="formula-math-box" style={{ textAlign: 'left', padding: '12px 14px' }}>
                            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-gold)', marginBottom: '6px' }}>
                              {f.name}
                            </div>
                            <MathFormula latex={f.latex} displayMode />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
