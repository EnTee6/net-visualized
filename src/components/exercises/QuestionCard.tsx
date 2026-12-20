import type { ReactNode } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { Lang } from '../../types/course';
import { LETTERS, renderInlineCode } from './quizUtils';

export interface QuestionCardProps {
  lang: Lang;
  metaLeft: ReactNode;
  metaRight?: ReactNode;
  prompt: string;
  options: string[];
  imgs?: string[];
  imgAltPrefix: string;
  pickedIndex?: number;
  correctIndex: number;
  /** Whether correct/wrong feedback & explanation should be revealed */
  reveal: boolean;
  /** Disables clicking options (e.g. after exam submission) */
  disabled?: boolean;
  /** Show numeric shortcut hints (1..N) next to options */
  showShortcutHints?: boolean;
  explanation?: string;
  onSelectOption: (optionIndex: number) => void;
  footer?: ReactNode;
}

export function QuestionCard({
  lang,
  metaLeft,
  metaRight,
  prompt,
  options,
  imgs,
  imgAltPrefix,
  pickedIndex,
  correctIndex,
  reveal,
  disabled = false,
  showShortcutHints = false,
  explanation,
  onSelectOption,
  footer,
}: QuestionCardProps) {
  const isAnswered = pickedIndex !== undefined;
  const isCorrect = isAnswered && pickedIndex === correctIndex;

  return (
    <article className="quiz-card">
      <div className="step-card__meta quiz-card__meta">
        <div className="quiz-card__meta-left tabular">{metaLeft}</div>
        {metaRight && <div className="quiz-card__meta-right">{metaRight}</div>}
      </div>

      <h2 className="step-card__title quiz-prompt">{renderInlineCode(prompt)}</h2>

      {imgs && imgs.length > 0 && (
        <div className="quiz-img-wrap">
          {imgs.map((src, i) => (
            <img key={i} src={src} alt={`${imgAltPrefix} #${i + 1}`} loading="lazy" />
          ))}
        </div>
      )}

      <div className="quiz-options" role="group" aria-label={lang === 'vi' ? 'Các phương án trả lời' : 'Answer options'}>
        {options.map((opt, oi) => {
          const selected = pickedIndex === oi;
          const isRight = reveal && oi === correctIndex;
          const isWrong = reveal && selected && oi !== correctIndex;
          const letter = LETTERS[oi] ?? String(oi + 1);

          return (
            <button
              key={oi}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              className={`quiz-opt${selected && !reveal ? ' is-selected' : ''}${isRight ? ' is-correct' : ''}${
                isWrong ? ' is-wrong' : ''
              }`}
              onClick={() => onSelectOption(oi)}
            >
              <span className="quiz-opt__letter">
                {letter}.
                {showShortcutHints && !disabled && (
                  <span className="quiz-opt__kbd" aria-hidden="true">
                    {oi + 1}
                  </span>
                )}
              </span>
              <span className="quiz-opt__text">{renderInlineCode(opt)}</span>
              {isRight && (
                <CheckCircle2
                  size={16}
                  className="quiz-opt__status quiz-opt__status--ok"
                  aria-label={lang === 'vi' ? 'Đáp án đúng' : 'Correct answer'}
                />
              )}
              {isWrong && (
                <XCircle
                  size={16}
                  className="quiz-opt__status quiz-opt__status--err"
                  aria-label={lang === 'vi' ? 'Đáp án bạn chọn sai' : 'Your wrong choice'}
                />
              )}
            </button>
          );
        })}
      </div>

      {reveal && (
        <div className={`quiz-explain${isAnswered ? (isCorrect ? ' is-ok' : ' is-err') : ''}`}>
          <strong>
            {isAnswered ? (
              isCorrect ? (
                <>
                  <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                  {lang === 'vi' ? 'Chính xác' : 'Correct'}
                </>
              ) : (
                <>
                  <XCircle size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                  {lang === 'vi'
                    ? `Chưa đúng · Đáp án ${LETTERS[correctIndex] ?? correctIndex + 1}`
                    : `Incorrect · Answer ${LETTERS[correctIndex] ?? correctIndex + 1}`}
                </>
              )
            ) : (
              <>
                <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                {lang === 'vi'
                  ? `Đáp án đúng: ${LETTERS[correctIndex] ?? correctIndex + 1}`
                  : `Correct answer: ${LETTERS[correctIndex] ?? correctIndex + 1}`}
              </>
            )}
          </strong>
          {explanation && <> — {renderInlineCode(explanation)}</>}
        </div>
      )}

      {footer}
    </article>
  );
}
