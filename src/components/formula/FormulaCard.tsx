import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, Calculator, Check, ChevronDown, ChevronUp, Copy, GitBranch } from 'lucide-react';
import { Formula } from '../../types/curriculum';
import { SUBJECTS } from '../../data';
import { useStudySpace } from '../../context/StudySpaceContext';
import { useStudyAudio } from '../../context/AudioContext';
import { MathFormula } from '../common/MathFormula';
import { VerificationBadge } from '../common/VerificationBadge';

interface FormulaCardProps {
  formula: Formula;
}

const INTERACTIVE_IDS = new Set([
  'f-toan-cosin',
  'f-toan-heron',
  'f-toan-ham-bac-hai',
  'f-ly-pt-cd-bien-doi',
  'f-ly-roi-tu-do',
  'f-ly-newton-2',
  'f-ly-co-nang',
  'f-hoa-vant-hoff',
]);

const FormulaSandbox: React.FC<{ formulaId: string }> = ({ formulaId }) => {
  const [v1, setV1] = useState<number>(() => {
    if (formulaId === 'f-toan-cosin') return 8;
    if (formulaId === 'f-toan-heron') return 5;
    if (formulaId === 'f-toan-ham-bac-hai') return 1;
    if (formulaId === 'f-ly-pt-cd-bien-doi') return 10;
    if (formulaId === 'f-ly-roi-tu-do') return 20;
    if (formulaId === 'f-ly-newton-2') return 12;
    if (formulaId === 'f-ly-co-nang') return 10;
    return 3;
  });
  const [v2, setV2] = useState<number>(() => {
    if (formulaId === 'f-toan-cosin') return 5;
    if (formulaId === 'f-toan-heron') return 6;
    if (formulaId === 'f-toan-ham-bac-hai') return -4;
    if (formulaId === 'f-ly-pt-cd-bien-doi') return 2;
    if (formulaId === 'f-ly-roi-tu-do') return 10;
    if (formulaId === 'f-ly-newton-2') return 4;
    if (formulaId === 'f-ly-co-nang') return 10;
    return 20;
  });
  const [v3, setV3] = useState<number>(() => {
    if (formulaId === 'f-toan-cosin') return 60;
    if (formulaId === 'f-toan-heron') return 7;
    if (formulaId === 'f-toan-ham-bac-hai') return 7;
    if (formulaId === 'f-ly-pt-cd-bien-doi') return 5;
    return 40;
  });

  if (formulaId === 'f-toan-cosin') {
    const rad = (v3 * Math.PI) / 180;
    const a2 = v1 * v1 + v2 * v2 - 2 * v1 * v2 * Math.cos(rad);
    const a = a2 > 0 ? Math.sqrt(a2) : 0;
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Tính cạnh a</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Cạnh b: <strong>{v1}</strong>
            <input type="range" min={1} max={20} step={1} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Cạnh c: <strong>{v2}</strong>
            <input type="range" min={1} max={20} step={1} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Góc A: <strong>{v3}°</strong>
            <input type="range" min={10} max={170} step={5} value={v3} onChange={(e) => setV3(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          a² = {a2.toFixed(2)} ⇒ <strong>a ≈ {a.toFixed(2)}</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-toan-heron') {
    const valid = v1 + v2 > v3 && v1 + v3 > v2 && v2 + v3 > v1;
    const p = (v1 + v2 + v3) / 2;
    const area = valid ? Math.sqrt(p * (p - v1) * (p - v2) * (p - v3)) : 0;
    const r = valid && p > 0 ? area / p : 0;
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Tính diện tích &amp; bán kính nội tiếp r</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Cạnh a: <strong>{v1}</strong>
            <input type="range" min={1} max={20} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Cạnh b: <strong>{v2}</strong>
            <input type="range" min={1} max={20} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Cạnh c: <strong>{v3}</strong>
            <input type="range" min={1} max={20} value={v3} onChange={(e) => setV3(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          {valid ? (
            <>p = {p.toFixed(1)} · <strong>S ≈ {area.toFixed(2)}</strong> · <strong>r ≈ {r.toFixed(2)}</strong></>
          ) : (
            <span style={{ color: 'var(--status-error-text)' }}>Ba cạnh chưa thỏa bất đẳng thức tam giác!</span>
          )}
        </div>
      </div>
    );
  }

  if (formulaId === 'f-toan-ham-bac-hai') {
    const a = v1 === 0 ? 1 : v1;
    const delta = v2 * v2 - 4 * a * v3;
    const xi = -v2 / (2 * a);
    const yi = -delta / (4 * a);
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Đỉnh Parabol y = ax² + bx + c</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Hệ số a: <strong>{a}</strong>
            <input type="range" min={-5} max={5} step={1} value={a} onChange={(e) => setV1(Number(e.target.value) || 1)} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Hệ số b: <strong>{v2}</strong>
            <input type="range" min={-10} max={10} step={1} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Hệ số c: <strong>{v3}</strong>
            <input type="range" min={-10} max={10} step={1} value={v3} onChange={(e) => setV3(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          Trục đối xứng x = {xi.toFixed(2)} · Đỉnh <strong>I({xi.toFixed(2)}; {yi.toFixed(2)})</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-ly-pt-cd-bien-doi') {
    const v = v1 + v2 * v3;
    const d = v1 * v3 + 0.5 * v2 * v3 * v3;
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Động học biến đổi đều</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            v₀: <strong>{v1} m/s</strong>
            <input type="range" min={0} max={30} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            a: <strong>{v2} m/s²</strong>
            <input type="range" min={-5} max={10} step={0.5} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            t: <strong>{v3} s</strong>
            <input type="range" min={1} max={20} value={v3} onChange={(e) => setV3(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          v = <strong>{v.toFixed(1)} m/s</strong> · d = <strong>{d.toFixed(1)} m</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-ly-roi-tu-do') {
    const t = Math.sqrt((2 * v1) / v2);
    const v = Math.sqrt(2 * v2 * v1);
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Sự rơi tự do</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Độ cao h: <strong>{v1} m</strong>
            <input type="range" min={1} max={100} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Gia tốc g: <strong>{v2} m/s²</strong>
            <input type="range" min={9.8} max={10} step={0.1} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          Thời gian rơi t ≈ <strong>{t.toFixed(2)} s</strong> · Vận tốc chạm đất v ≈ <strong>{v.toFixed(2)} m/s</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-ly-newton-2') {
    const a = v1 / v2;
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Định luật 2 Newton</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Hợp lực F: <strong>{v1} N</strong>
            <input type="range" min={1} max={100} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Khối lượng m: <strong>{v2} kg</strong>
            <input type="range" min={1} max={50} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          Gia tốc a = F / m = <strong>{a.toFixed(2)} m/s²</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-ly-co-nang') {
    const hMax = (v1 * v1) / (2 * v2);
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Độ cao cực đại khi ném lên</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Vận tốc ném v₀: <strong>{v1} m/s</strong>
            <input type="range" min={1} max={40} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Gia tốc g: <strong>{v2} m/s²</strong>
            <input type="range" min={9.8} max={10} step={0.1} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          h_max = v₀² / (2g) ≈ <strong>{hMax.toFixed(2)} m</strong>
        </div>
      </div>
    );
  }

  if (formulaId === 'f-hoa-vant-hoff') {
    const ratio = Math.pow(v1, (v3 - v2) / 10);
    return (
      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Thử nghiệm nhanh: Hệ số Van&apos;t Hoff</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <label style={{ fontSize: '12.5px' }}>
            Hệ số γ: <strong>{v1}</strong>
            <input type="range" min={2} max={4} step={0.5} value={v1} onChange={(e) => setV1(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Nhiệt độ T₁: <strong>{v2} °C</strong>
            <input type="range" min={0} max={80} step={5} value={v2} onChange={(e) => setV2(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label style={{ fontSize: '12.5px' }}>
            Nhiệt độ T₂: <strong>{v3} °C</strong>
            <input type="range" min={0} max={100} step={5} value={v3} onChange={(e) => setV3(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <div className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>
          Tỉ lệ tốc độ v₂ / v₁ ≈ <strong>{ratio.toFixed(2)} lần</strong>
        </div>
      </div>
    );
  }

  return null;
};

export const FormulaCard: React.FC<FormulaCardProps> = ({ formula }) => {
  const { isFormulaSaved, toggleSaveFormula } = useStudySpace();
  const { playChime, playClick } = useStudyAudio();
  const [copied, setCopied] = useState(false);
  const [showSandbox, setShowSandbox] = useState(false);
  const [showDerived, setShowDerived] = useState(true);

  const saved = isFormulaSaved(formula.id);
  const subjectName =
    SUBJECTS.find((s) => s.slug === formula.subjectSlug)?.name ?? formula.subjectSlug;
  const hasSandbox = INTERACTIVE_IDS.has(formula.id);
  const derivedList = formula.derivedFormulas ?? [];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula.plainText);
      playChime();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <article className="formula-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
        }}
      >
        <div>
          <div className="meta-row" style={{ marginBottom: '6px' }}>
            <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>{subjectName}</span>
            <span aria-hidden="true">·</span>
            <span>{formula.topic}</span>
            <span aria-hidden="true">·</span>
            <VerificationBadge status={formula.status} />
          </div>
          <h3 className="card-title" style={{ marginBottom: 0 }}>
            {formula.name}
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {hasSandbox && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                playClick();
                setShowSandbox((prev) => !prev);
              }}
            >
              <Calculator size={15} />
              <span>{showSandbox ? 'Ẩn tính thử' : 'Tính thử'}</span>
            </button>
          )}
          <button type="button" className="btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'Đã chép' : 'Chép'}</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              playChime();
              toggleSaveFormula(formula.id);
            }}
            aria-pressed={saved}
          >
            {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            <span>{saved ? 'Đã lưu' : 'Lưu'}</span>
          </button>
        </div>
      </div>

      <div className="formula-math-box">
        <MathFormula latex={formula.latex} displayMode />
      </div>

      {showSandbox && <FormulaSandbox formulaId={formula.id} />}

      {derivedList.length > 0 && (
        <div
          style={{
            marginTop: '14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-secondary)',
            padding: '14px 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--accent-gold)',
              }}
            >
              <GitBranch size={15} />
              <span>Công thức suy ra &amp; Hệ quả ({derivedList.length})</span>
            </div>
            <button
              type="button"
              onClick={() => setShowDerived((prev) => !prev)}
              style={{
                background: 'none',
                border: 'none',
                padding: '2px 6px',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
              }}
            >
              <span>{showDerived ? 'Thu gọn' : 'Mở rộng'}</span>
              {showDerived ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {showDerived && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '10px',
                marginTop: '12px',
              }}
            >
              {derivedList.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px 14px',
                  }}
                >
                  <div style={{ fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>
                    {item.label}
                  </div>
                  <div style={{ overflowX: 'auto', padding: '4px 0' }}>
                    <MathFormula latex={item.latex} displayMode={false} />
                  </div>
                  {item.note && (
                    <div style={{ marginTop: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                      {item.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="formula-detail-grid">
        <div className="detail-block">
          <h4>Giải thích đại lượng</h4>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {formula.variables.map((v) => (
              <li key={v.symbol}>
                <MathFormula latex={v.symbol} displayMode={false} />: {v.meaning}
                {v.unit ? ` (${v.unit})` : ''}
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-block">
          <h4>Điều kiện áp dụng &amp; Đơn vị</h4>
          <p style={{ margin: '0 0 8px' }}>{formula.conditions}</p>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            <strong>Đơn vị:</strong> {formula.units}
          </p>
        </div>
      </div>

      <div className="detail-block" style={{ marginTop: '14px' }}>
        <h4>Ví dụ minh họa</h4>
        <p style={{ margin: '0 0 6px' }}>
          <strong>Bài toán:</strong> {formula.workedExample.problem}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Lời giải:</strong> {formula.workedExample.solution}
        </p>
      </div>

      {formula.commonMistakes.length > 0 && (
        <div className="mistake-box">
          <strong>Lỗi thường gặp cần tránh:</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
            {formula.commonMistakes.map((mistake, idx) => (
              <li key={idx}>{mistake}</li>
            ))}
          </ul>
        </div>
      )}

      {formula.supplementaryNote && (
        <p style={{ margin: '12px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
          <strong>Ghi chú mở rộng:</strong> {formula.supplementaryNote}
        </p>
      )}
    </article>
  );
};
