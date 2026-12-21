import { useEffect, useRef } from 'react';
import { CheckCircle2, Circle, Target } from 'lucide-react';
import type { BiText, Lang, Lesson, LessonStep, StepBlock, StepKind } from '../types/course';

const KIND_LABELS: Record<StepKind, BiText> = {
  concept: { vi: 'Khái niệm', en: 'Concept' },
  how: { vi: 'Cơ chế hoạt động', en: 'How it works' },
  depth: { vi: 'Chuyên sâu', en: 'In depth' },
  example: { vi: 'Ví dụ chuẩn', en: 'Example' },
  problem: { vi: 'Vấn đề & Thách thức', en: 'Problem' },
  tradeoff: { vi: 'Đánh đổi', en: 'Trade-off' },
  recap: { vi: 'Tổng kết', en: 'Recap' },
};

function renderBlock(block: StepBlock, lang: Lang, idx: number) {
  switch (block.type) {
    case 'formula':
      return (
        <div key={idx} className="blk-formula">
          <div className="blk-formula__label">{block.label[lang]}</div>
          <div className="blk-formula__expr">{block.expression}</div>
          {block.note && <div className="blk-formula__note">{block.note[lang]}</div>}
        </div>
      );
    case 'callout':
      return (
        <div
          key={idx}
          className={`blk-callout${block.variant === 'tip' ? ' blk-callout--tip' : ''}${
            block.variant === 'warning' ? ' blk-callout--warning' : ''
          }`}
        >
          <div className="blk-callout__label">{block.label[lang]}</div>
          <div>{block.text[lang]}</div>
        </div>
      );
    case 'stat':
      return (
        <div key={idx} className="blk-stat">
          <div className="blk-stat__val tabular">{block.value}</div>
          <div className="blk-stat__label">{block.label[lang]}</div>
          {block.detail && <div className="blk-stat__detail">{block.detail[lang]}</div>}
        </div>
      );
    case 'code':
      return (
        <div key={idx}>
          {block.caption && <div className="blk-code-caption">{block.caption[lang]}</div>}
          <pre className="blk-code">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case 'table':
      return (
        <div key={idx} className="blk-table-wrap">
          <table className="blk-table">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h[lang]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{typeof cell === 'string' ? cell : cell[lang]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'sequence':
      return (
        <div key={idx} className="blk-seq">
          {block.items.map((item, i) => (
            <div key={i} className="blk-seq__item">
              <div className="blk-seq__title">{item.title[lang]}</div>
              <div className="blk-seq__detail">{item.detail[lang]}</div>
            </div>
          ))}
        </div>
      );
    case 'checklist':
      return (
        <ul key={idx} className="blk-checklist">
          {block.items.map((item, i) => (
            <li key={i}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>
      );
  }
}

interface StepCardProps {
  lesson: Lesson;
  step: LessonStep;
  stepIndex: number;
  maxReachedStep: number;
  lang: Lang;
}

export function StepCard({ lesson, step, stepIndex, maxReachedStep, lang }: StepCardProps) {
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.scrollTop = 0;
    }
  }, [lesson.slug, stepIndex]);

  const reachedObjectives = new Set<number>();
  for (let i = 0; i <= maxReachedStep && i < lesson.steps.length; i++) {
    const objIdx = lesson.steps[i].objectiveIndex;
    if (objIdx !== undefined) reachedObjectives.add(objIdx);
  }
  if (maxReachedStep >= lesson.steps.length - 1) {
    lesson.objectives.forEach((_, idx) => reachedObjectives.add(idx));
  }

  return (
    <aside ref={railRef} className="rail" aria-label={lang === 'vi' ? 'Giải thích từng bước' : 'Step explanation'}>
      <article key={stepIndex} className="card">
        <div className="step-card__meta">
          <span className="tabular">
            {lang === 'vi'
              ? `Bước ${stepIndex + 1} / ${lesson.steps.length}`
              : `Step ${stepIndex + 1} of ${lesson.steps.length}`}
          </span>
          <span className={`kind-pill kind--${step.kind}`}>
            {KIND_LABELS[step.kind][lang]}
          </span>
        </div>

        <div key={`${lesson.slug}-${step.id}`} className="step-card__body">
          <h2 className="step-card__title">{step.title[lang]}</h2>
          {step.paragraphs.map((p, i) => (
            <p key={i} className="step-card__p">
              {p[lang]}
            </p>
          ))}
          {step.blocks && step.blocks.length > 0 && (
            <div className="blk-stack">
              {step.blocks.map((block, i) => renderBlock(block, lang, i))}
            </div>
          )}
        </div>
      </article>

      <section className="card" aria-label={lang === 'vi' ? 'Mục tiêu bài học' : 'Learning objectives'}>
        <div className="objectives-card__head">
          <span className="objective-heading"><Target size={17} aria-hidden="true" />{lang === 'vi' ? 'Bạn sẽ nắm vững' : "You'll learn"}</span>
          <span className="tabular" style={{ color: 'var(--ink-muted)', fontWeight: 600 }}>
            {reachedObjectives.size}/{lesson.objectives.length}
          </span>
        </div>
        <ul className="objectives-list">
          {lesson.objectives.map((obj, idx) => {
            const reached = reachedObjectives.has(idx);
            return (
              <li key={idx} className={`objective-item${reached ? ' is-reached' : ''}`}>
                {reached ? (
                  <CheckCircle2 size={15} aria-hidden="true" />
                ) : (
                  <Circle size={14} aria-hidden="true" />
                )}
                <span>
                  <span className="sr-only">
                    {reached
                      ? lang === 'vi'
                        ? 'Đã đạt: '
                        : 'Reached: '
                      : lang === 'vi'
                        ? 'Chưa đạt: '
                        : 'Pending: '}
                  </span>
                  {obj[lang]}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
