import { useLayoutEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import type { Lang, SceneId } from '../types/course';
import { toneColor } from './iso/isoMath';
import { renderCh1to3Scene } from './iso/scenesCh1to3';
import { renderCh4to5Scene } from './iso/scenesCh4to5';

export function IsometricStage({
  sceneId,
  stepIndex,
  lang,
}: {
  sceneId: SceneId;
  stepIndex: number;
  lang: Lang;
}) {
  const [zoomed, setZoomed] = useState(false);
  const [compact, setCompact] = useState(false);
  const drawing = useRef<SVGGElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el || !zoomed) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    const frame = requestAnimationFrame(() => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [zoomed, stepIndex]);
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setCompact(el.clientWidth <= 520));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const safeStep = Math.max(0, Math.floor(stepIndex));
  const scene =
    renderCh1to3Scene(sceneId, safeStep, lang) ??
    renderCh4to5Scene(sceneId, safeStep, lang, compact && !zoomed);

  useLayoutEffect(() => {
    const group = drawing.current;
    const svg = group?.ownerSVGElement;
    if (!group || !svg) return;
    const fit = () => {
      const box = group.getBBox();
      // Keep compact diagrams readable without stretching tall scenes beyond the lesson.
      const width = Math.max(box.width + 32, (box.height + 32) * (compact && !zoomed ? 0.85 : 1.55));
      const height = Math.max(box.height + 32, width / 2.1);
      svg.setAttribute('viewBox', [box.x + (box.width - width) / 2, box.y + (box.height - height) / 2, width, height].join(' '));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(group);
    return () => observer.disconnect();
  }, [sceneId, safeStep, lang, compact, zoomed]);

  if (!scene) {
    return (
      <div className="stage-wrap">
        <p className="stage-caption" role="status">
          {lang === 'vi' ? 'Chưa có hình minh họa cho bước này.' : 'No illustration is available for this step.'}
        </p>
      </div>
    );
  }

  return (
    <div className="stage-wrap">
      <div
        ref={viewport}
        className={zoomed ? 'stage has-scene is-zoomed' : 'stage has-scene'}
        onKeyDown={(e) => {
          if (zoomed && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) e.stopPropagation();
        }}
      >
        <svg
          className="stage-svg"
          viewBox="0 0 760 360"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={scene.caption}
        >
          <defs>
            <pattern id="iso-grid" width="48" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 0 14 L 24 0 L 48 14 L 24 28 Z"
                fill="none"
                stroke="var(--iso-grid)"
                strokeWidth="0.85"
              />
            </pattern>
            <radialGradient id="iso-fade" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="white" stopOpacity="0.95" />
              <stop offset="72%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="iso-mask">
              <rect width="760" height="400" fill="url(#iso-fade)" />
            </mask>
            <filter id="iso-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="760" height="400" fill="url(#iso-grid)" mask="url(#iso-mask)" />

          <g ref={drawing} key={`${sceneId}-${safeStep}`}>{scene.body}</g>
        </svg>
      </div>
      <div className="stage-details">
        <div className="stage-metric" style={{ borderLeftColor: toneColor(scene.metricTone) }}>
          <span>{scene.metricTitle}</span>
          <strong>{scene.metricValue}</strong>
        </div>
        <button type="button" className="icon-btn stage-zoom" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
          <ZoomIcon size={16} aria-hidden="true" />
          {zoomed
            ? lang === 'vi' ? 'Thu nhỏ' : 'Zoom out'
            : lang === 'vi' ? 'Phóng to' : 'Zoom in'}
        </button>
      </div>
      <p className="stage-caption">{scene.caption}</p>
    </div>
  );
}
