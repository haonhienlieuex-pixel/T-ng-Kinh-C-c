import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookmarkMinus, CheckCircle2, Trash2 } from 'lucide-react';
import { FORMULAS, LESSONS, SUBJECTS } from '../data';
import { useStudySpace } from '../context/StudySpaceContext';
import { FormulaCard } from '../components/formula/FormulaCard';
import { EmptyState } from '../components/common/EmptyState';
import { StudyTipCard } from '../components/common/StudyTipCard';

export const StudySpacePage: React.FC = () => {
  const {
    savedLessonIds,
    savedFormulaIds,
    completedLessonIds,
    recentLessonIds,
    notes,
    toggleSaveLesson,
    saveNote,
    deleteNote,
  } = useStudySpace();

  const [activeTab, setActiveTab] = useState<'lessons' | 'formulas' | 'notes'>('lessons');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const savedLessons = LESSONS.filter((l) => savedLessonIds.includes(l.id));
  const savedFormulas = FORMULAS.filter((f) => savedFormulaIds.includes(f.id));
  const recentLessons = recentLessonIds
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const completionPct =
    LESSONS.length > 0 ? Math.round((completedLessonIds.length / LESSONS.length) * 100) : 0;

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    saveNote({
      targetType: 'general',
      title: noteTitle.trim() || 'Ghi chú học tập',
      content: noteContent.trim(),
    });
    setNoteTitle('');
    setNoteContent('');
  };

  return (
    <div className="container page-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Lưu trữ trên trình duyệt</span>
          <h1>Góc học tập cá nhân</h1>
        </div>
        <span className="tabular-nums" style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
          Tiến độ Lớp 10: {completedLessonIds.length}/{LESSONS.length} bài ({completionPct}%)
        </span>
      </div>

      {/* Progress Summary + Study Tip */}
      <div className="grid-2" style={{ marginBottom: '24px', alignItems: 'stretch' }}>
        <div className="lesson-block" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 12px' }}>Tổng quan tiến độ</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
              <div className="detail-block">
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Đã xong</div>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
                  {completedLessonIds.length}/{LESSONS.length}
                </div>
              </div>
              <div className="detail-block">
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Đã lưu</div>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
                  {savedLessonIds.length + savedFormulaIds.length}
                </div>
              </div>
              <div className="detail-block">
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Ghi chú</div>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
                  {notes.length}
                </div>
              </div>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            Mọi bài học, công thức đã lưu và ghi chú đều được giữ an toàn ngay trong trình duyệt của bạn.
          </p>
        </div>

        <StudyTipCard />
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: '24px' }}>
        <div className="segmented-group segmented-group-light" role="tablist" aria-label="Mục góc học tập">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lessons'}
            className={`segment-btn${activeTab === 'lessons' ? ' active' : ''}`}
            onClick={() => setActiveTab('lessons')}
          >
            Bài học ({savedLessons.length} đã lưu)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formulas'}
            className={`segment-btn${activeTab === 'formulas' ? ' active' : ''}`}
            onClick={() => setActiveTab('formulas')}
          >
            Công thức đã lưu ({savedFormulas.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            className={`segment-btn${activeTab === 'notes' ? ' active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            Sổ ghi chú ({notes.length})
          </button>
        </div>
      </div>

      {activeTab === 'lessons' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>
              Bài học đã lưu
            </h2>
            {savedLessons.length > 0 ? (
              <div className="grid-2">
                {savedLessons.map((lesson) => {
                  const subjName =
                    SUBJECTS.find((s) => s.slug === lesson.subjectSlug)?.name ?? lesson.subjectSlug;
                  return (
                    <div key={lesson.id} className="library-card">
                      <div>
                        <div className="meta-row" style={{ marginBottom: '6px' }}>
                          <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                            {subjName}
                          </span>
                          {completedLessonIds.includes(lesson.id) && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="status-label status-verified">
                                <CheckCircle2 size={13} />
                                Đã hoàn thành
                              </span>
                            </>
                          )}
                        </div>
                        <Link to={`/bai-hoc/${lesson.id}`}>
                          <h3 className="card-title">{lesson.title}</h3>
                        </Link>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '12px' }}>
                        <Link to={`/bai-hoc/${lesson.id}`} className="btn-secondary">
                          Mở bài học
                        </Link>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => toggleSaveLesson(lesson.id)}
                        >
                          <BookmarkMinus size={14} />
                          <span>Bỏ lưu</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                title="Chưa có bài học nào được lưu"
                description="Khi đọc một bài học bất kì, nhấn nút 'Lưu bài học' để thêm vào danh sách ôn tập tại đây."
                action={
                  <Link to="/mon/toan" className="btn-primary">
                    Khám phá môn Toán 10
                  </Link>
                }
              />
            )}
          </div>

          {recentLessons.length > 0 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>
                Xem gần đây
              </h2>
              <div className="grid-3">
                {recentLessons.map((lesson) => (
                  <Link key={lesson.id} to={`/bai-hoc/${lesson.id}`} className="library-card">
                    <div className="meta-row" style={{ marginBottom: '6px' }}>
                      <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
                        {SUBJECTS.find((s) => s.slug === lesson.subjectSlug)?.name}
                      </span>
                    </div>
                    <h3 className="card-title" style={{ marginBottom: 0 }}>
                      {lesson.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'formulas' && (
        <div>
          {savedFormulas.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {savedFormulas.map((formula) => (
                <FormulaCard key={formula.id} formula={formula} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Chưa có công thức nào được lưu"
              description="Vào Thư viện công thức và nhấn 'Lưu' ở các công thức bạn cần ghi nhớ nhanh."
              action={
                <Link to="/cong-thuc" className="btn-primary">
                  Mở thư viện công thức
                </Link>
              }
            />
          )}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <form onSubmit={handleCreateNote} className="lesson-block">
            <h2>Thêm ghi chú mới</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                type="text"
                className="filter-input"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="Tiêu đề (vd: Lưu ý công thức Enthalpy)"
              />
              <textarea
                rows={4}
                className="filter-input"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Nội dung ghi chú..."
                style={{ resize: 'vertical' }}
              />
              <div>
                <button type="submit" className="btn-primary">
                  Lưu ghi chú
                </button>
              </div>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {notes.length > 0 ? (
              notes.map((note) => (
                <article key={note.id} className="lesson-block" style={{ marginBottom: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '10px',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h3 style={{ margin: '0 0 2px', fontFamily: 'var(--font-serif)' }}>
                        {note.title}
                      </h3>
                      <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {new Date(note.updatedAt).toLocaleString('vi-VN')}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => deleteNote(note.id)}
                      aria-label="Xóa ghi chú"
                    >
                      <Trash2 size={14} />
                      <span>Xóa</span>
                    </button>
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{note.content}</p>
                </article>
              ))
            ) : (
              <EmptyState
                title="Sổ ghi chú đang trống"
                description="Tạo ghi chú mới bên cạnh hoặc ghi chú trực tiếp trong từng bài học."
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
