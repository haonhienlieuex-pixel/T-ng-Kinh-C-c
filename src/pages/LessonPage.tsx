import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  HelpCircle,
  NotebookPen,
} from 'lucide-react';
import { CHAPTERS, FORMULAS, LESSONS, SUBJECTS } from '../data';
import { useStudySpace } from '../context/StudySpaceContext';
import { useStudyAudio } from '../context/AudioContext';
import { VerificationBadge } from '../components/common/VerificationBadge';
import { FormulaCard } from '../components/formula/FormulaCard';
import { EmptyState } from '../components/common/EmptyState';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const {
    isLessonSaved,
    toggleSaveLesson,
    isLessonCompleted,
    toggleCompleteLesson,
    recordRecentLesson,
    saveNote,
  } = useStudySpace();
  const { playChime, playSuccess, playError, playClick } = useStudyAudio();

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [noteText, setNoteText] = useState('');
  const [noteSavedNotice, setNoteSavedNotice] = useState(false);

  const lesson = LESSONS.find((l) => l.id === lessonId);

  useEffect(() => {
    if (lesson) {
      recordRecentLesson(lesson.id);
      setSelectedAnswers({});
      setRevealedHints({});
      setNoteSavedNotice(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <div className="container page-section">
        <EmptyState
          title="Không tìm thấy bài học"
          description="Bài học không tồn tại hoặc đã được di chuyển sang mục khác."
          action={
            <Link to="/" className="btn-primary">
              Về trang chủ
            </Link>
          }
        />
      </div>
    );
  }

  const subject = SUBJECTS.find((s) => s.slug === lesson.subjectSlug);
  const chapter = CHAPTERS.find((c) => c.id === lesson.chapterId);
  const formulas = FORMULAS.filter((f) => lesson.importantFormulaIds.includes(f.id));
  const relatedLessons = LESSONS.filter((l) => lesson.relatedLessonIds.includes(l.id));

  const saved = isLessonSaved(lesson.id);
  const completed = isLessonCompleted(lesson.id);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    playChime();
    saveNote({
      targetType: 'lesson',
      targetId: lesson.id,
      title: lesson.title,
      content: noteText.trim(),
    });
    setNoteText('');
    setNoteSavedNotice(true);
    setTimeout(() => setNoteSavedNotice(false), 2500);
  };

  return (
    <div className="container page-section">
      {/* Lesson Header */}
      <div className="lesson-block">
        <div className="meta-row" style={{ marginBottom: '10px' }}>
          <Link to="/" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
            Trang chủ
          </Link>
          <span aria-hidden="true">/</span>
          {subject && (
            <Link to={`/mon/${subject.slug}`} style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
              {subject.name}
            </Link>
          )}
          {chapter && (
            <>
              <span aria-hidden="true">/</span>
              <span>{chapter.title}</span>
            </>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <h1
              style={{
                margin: '0 0 10px',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                textWrap: 'balance',
              }}
            >
              {lesson.title}
            </h1>
            <div className="meta-row">
              <VerificationBadge status={lesson.status} />
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Thời lượng dự kiến: {lesson.estimatedMinutes} phút</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Cập nhật: {lesson.updatedAt}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                playChime();
                toggleSaveLesson(lesson.id);
              }}
              aria-pressed={saved}
            >
              {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              <span>{saved ? 'Đã lưu bài' : 'Lưu bài học'}</span>
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                if (!completed) playSuccess();
                else playClick();
                toggleCompleteLesson(lesson.id);
              }}
              aria-pressed={completed}
            >
              {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
              <span>{completed ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Concepts & Theory */}
      <div className="two-col-layout">
        <aside className="toc-sidebar" aria-label="Mục lục bài học">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
            Nội dung bài học
          </strong>
          <ul className="toc-list">
            <li><a href="#muc-tieu" className="toc-link">1. Trọng tâm kiến thức</a></li>
            <li><a href="#ly-thuyet" className="toc-link">2. Tóm tắt lý thuyết SGK</a></li>
            {lesson.definitions.length > 0 && (
              <li><a href="#khai-niem" className="toc-link">3. Khái niệm & Thuật ngữ</a></li>
            )}
            {formulas.length > 0 && (
              <li><a href="#cong-thuc" className="toc-link">4. Công thức liên quan</a></li>
            )}
            {lesson.workedExamples.length > 0 && (
              <li><a href="#vi-du" className="toc-link">5. Ví dụ có lời giải</a></li>
            )}
            {lesson.exercises.length > 0 && (
              <li><a href="#tu-luyen" className="toc-link">6. Tự kiểm tra nhanh</a></li>
            )}
            <li><a href="#ghi-chu" className="toc-link">7. Ghi chú cá nhân</a></li>
          </ul>
        </aside>

        <div>
          <section id="muc-tieu" className="lesson-block">
            <h2>1. Trọng tâm kiến thức (Chuẩn SGK KNTT)</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {lesson.keyConcepts.map((concept, idx) => (
                <li key={idx}>{concept}</li>
              ))}
            </ul>
          </section>

          <section id="ly-thuyet" className="lesson-block">
            <h2>2. Tóm tắt lý thuyết</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {lesson.theorySummary.map((line, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {line}
                </p>
              ))}
            </div>

            {lesson.supplementaryExplanation && (
              <div className="detail-block" style={{ marginTop: '16px' }}>
                <h4>Ghi chú mở rộng & Mẹo ghi nhớ</h4>
                <p style={{ margin: 0 }}>{lesson.supplementaryExplanation}</p>
              </div>
            )}
          </section>

          {lesson.definitions.length > 0 && (
            <section id="khai-niem" className="lesson-block">
              <h2>3. Khái niệm & Thuật ngữ</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {lesson.definitions.map((def, idx) => (
                  <div key={idx} className="detail-block">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '10px',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <strong style={{ fontSize: '15px' }}>{def.term}</strong>
                      <VerificationBadge status={def.status} />
                    </div>
                    <p style={{ margin: 0 }}>{def.definition}</p>
                    {def.additionalNote && (
                      <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
                        Lưu ý: {def.additionalNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {formulas.length > 0 && (
            <section id="cong-thuc" style={{ marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 14px' }}>
                4. Công thức trọng tâm
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {formulas.map((f) => (
                  <FormulaCard key={f.id} formula={f} />
                ))}
              </div>
            </section>
          )}

          {lesson.workedExamples.length > 0 && (
            <section id="vi-du" className="lesson-block">
              <h2>5. Ví dụ minh họa</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {lesson.workedExamples.map((ex, idx) => (
                  <div key={ex.id} className="detail-block">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px',
                      }}
                    >
                      <strong>Ví dụ {idx + 1}</strong>
                      <VerificationBadge status={ex.status} />
                    </div>
                    <p style={{ margin: '0 0 10px' }}>
                      <strong>Đề bài:</strong> {ex.problem}
                    </p>
                    <ol style={{ margin: '0 0 10px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {ex.solutionSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                    <div style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>
                      Đáp án: {ex.answer}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.exercises.length > 0 && (
            <section id="tu-luyen" className="lesson-block">
              <h2>6. Tự kiểm tra nhanh</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {lesson.exercises.map((ex, qIdx) => {
                  const chosen = selectedAnswers[ex.id];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = isAnswered && chosen === ex.correctOptionIndex;
                  const hintVisible = revealedHints[ex.id];

                  return (
                    <div key={ex.id} className="detail-block">
                      <div style={{ fontWeight: 600, marginBottom: '10px' }}>
                        Câu {qIdx + 1}: {ex.question}
                      </div>

                      {ex.options && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
                          {ex.options.map((opt, oIdx) => {
                            const active = chosen === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => {
                                  if (oIdx === ex.correctOptionIndex) playSuccess();
                                  else playError();
                                  setSelectedAnswers((prev) => ({ ...prev, [ex.id]: oIdx }));
                                }}
                                style={{
                                  textAlign: 'left',
                                  padding: '10px 12px',
                                  borderRadius: 'var(--radius-sm)',
                                  border: active
                                    ? '1px solid var(--accent-gold)'
                                    : '1px solid var(--border-subtle)',
                                  background: active ? 'var(--accent-gold-soft)' : 'var(--bg-elevated)',
                                  color: 'var(--text-primary)',
                                  cursor: 'pointer',
                                  fontSize: '13.5px',
                                }}
                              >
                                <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() =>
                            setRevealedHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                          }
                        >
                          <HelpCircle size={14} />
                          <span>{hintVisible ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
                        </button>
                      </div>

                      {hintVisible && (
                        <p style={{ margin: '10px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
                          <strong>Gợi ý:</strong> {ex.hint}
                        </p>
                      )}

                      {isAnswered && (
                        <div
                          style={{
                            marginTop: '10px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-sm)',
                            background: isCorrect
                              ? 'var(--status-verified-bg)'
                              : 'var(--status-error-bg)',
                            color: isCorrect
                              ? 'var(--status-verified-text)'
                              : 'var(--status-error-text)',
                            fontSize: '13.5px',
                          }}
                        >
                          <strong>{isCorrect ? 'Chính xác!' : 'Chưa đúng.'}</strong> {ex.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Personal Note Box */}
          <section id="ghi-chu" className="lesson-block">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <NotebookPen size={20} style={{ color: 'var(--accent-gold)' }} />
              <span>7. Ghi chú nhanh vào Góc học tập</span>
            </h2>
            <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <textarea
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Ghi lại ý chính, công thức cần nhớ hoặc câu hỏi cho bài học này..."
                className="filter-input"
                style={{ width: '100%', resize: 'vertical' }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button type="submit" className="btn-primary">
                  Lưu ghi chú
                </button>
                {noteSavedNotice && (
                  <span className="status-label status-verified">
                    <CheckCircle2 size={14} />
                    Đã lưu vào Góc học tập
                  </span>
                )}
                <Link to="/goc-hoc-tap" style={{ fontSize: '13px', color: 'var(--accent-gold)', fontWeight: 600 }}>
                  Xem tất cả ghi chú →
                </Link>
              </div>
            </form>
          </section>

          {/* References & Related Lessons */}
          <section className="lesson-block">
            <h2>Nguồn tham khảo & Bài liên quan</h2>
            {lesson.references.length > 0 && (
              <ul style={{ margin: '0 0 14px', paddingLeft: '18px' }}>
                {lesson.references.map((ref) => (
                  <li key={ref.id} style={{ marginBottom: '6px' }}>
                    <span>{ref.title}</span> — <span style={{ color: 'var(--text-muted)' }}>{ref.source}</span>
                    {ref.url && (
                      <>
                        {' '}
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent-gold)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <span>Mở nguồn</span>
                          <ExternalLink size={12} />
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {relatedLessons.length > 0 && (
              <div className="meta-row">
                <strong>Bài liên quan:</strong>
                {relatedLessons.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/bai-hoc/${rel.id}`}
                    style={{ color: 'var(--accent-gold)', fontWeight: 600 }}
                  >
                    {rel.title}
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
