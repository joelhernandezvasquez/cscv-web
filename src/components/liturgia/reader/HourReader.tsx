'use client';

import { useEffect, useRef, useState } from "react";
import type { LiturgyBlock, LiturgySection } from "@/interfaces/liturgy";
import style from "./style.module.css";

interface Props {
  readingId: string; // date and hour; a new value starts the steps again
  hourTitle: string;
  sections: LiturgySection[];
}

interface Progress {
  readingId: string;
  open: number; // -1 = every part closed
  done: number[];
  shared: boolean;
}

const MIN_SIZE = 16;
const MAX_SIZE = 24;
const START_SIZE = 18;

const start = (readingId: string): Progress => ({ readingId, open: 0, done: [], shared: false });

const Block = ({ block }: { block: LiturgyBlock }) => {
  const className = block.kind === "verse" ? style.verse : block.kind === "subheading" ? style.subheading : undefined;
  return (
    <p className={className}>
      {block.marker && <strong className={style.marker}>{block.marker} </strong>}
      {block.text}
    </p>
  );
};

export const HourReader = ({ readingId, hourTitle, sections }: Props) => {
  const [progress, setProgress] = useState<Progress>(() => start(readingId));
  const [showAll, setShowAll] = useState(false);
  const [textSize, setTextSize] = useState(START_SIZE);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const amenRef = useRef<HTMLDivElement>(null);
  // Where the focus goes after "Continuar", whose button disappears.
  const pendingFocus = useRef<number | null>(null);

  // Reset during render when the day or hour changes, so old steps never flash.
  if (progress.readingId !== readingId) setProgress(start(readingId));
  const { open, done, shared } = progress.readingId === readingId ? progress : start(readingId);

  const total = sections.length;
  const finished = done.includes(total - 1);

  useEffect(() => {
    const target = pendingFocus.current;
    if (target === null) return;
    pendingFocus.current = null;
    (target >= total ? amenRef.current : stepRefs.current[target])?.focus();
  }, [progress, total]);

  useEffect(() => {
    if (!shared) return;
    const timer = setTimeout(() => setProgress((value) => ({ ...value, shared: false })), 1800);
    return () => clearTimeout(timer);
  }, [shared]);

  const toggle = (index: number) => {
    // With everything open, choosing a part goes back to step by step on that part.
    const next = showAll ? index : open === index ? -1 : index;
    setShowAll(false);
    setProgress((value) => ({ ...value, open: next }));
  };

  const advance = (index: number) => {
    const last = index === total - 1;
    pendingFocus.current = index + 1;
    setProgress((value) => ({
      ...value,
      open: last ? -1 : index + 1,
      done: value.done.includes(index) ? value.done : [...value.done, index],
    }));
  };

  const share = async () => {
    // The address always names the day and hour, so it opens the same text tomorrow.
    const [fecha, hora] = readingId.split("/");
    const { origin, pathname } = window.location;
    try {
      await navigator.clipboard.writeText(`${origin}${pathname}?fecha=${fecha}&hora=${hora}`);
    } catch {
      return; // no clipboard access: nothing visible happens
    }
    setProgress((value) => ({ ...value, shared: true }));
  };

  return (
    <div className={style.reader}>
      <div className={style.tools}>
        <span className={style.tools_progress} role="status">
          {done.length > 0 ? `${done.length} de ${total} partes rezadas` : `${total} partes · paso a paso`}
        </span>
        <div className={style.tools_actions}>
          <button type="button" className={style.toggle_btn} onClick={() => setShowAll((value) => !value)}>
            {showAll ? "Paso a paso" : "Mostrar todo"}
          </button>
          <div className={style.size_group} role="group" aria-label="Tamaño del texto">
            <button
              type="button"
              className={style.size_btn}
              aria-label="Texto más pequeño"
              disabled={textSize <= MIN_SIZE}
              onClick={() => setTextSize((size) => Math.max(MIN_SIZE, size - 1))}
            >
              A−
            </button>
            <button
              type="button"
              className={`${style.size_btn} ${style.size_btn_large}`}
              aria-label="Texto más grande"
              disabled={textSize >= MAX_SIZE}
              onClick={() => setTextSize((size) => Math.min(MAX_SIZE, size + 1))}
            >
              A+
            </button>
          </div>
          <button type="button" className={style.share_btn} onClick={share}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12v7h16v-7M12 3v12M7 8l5-5 5 5"/>
            </svg>
            <span aria-live="polite">{shared ? "Enlace copiado" : "Compartir"}</span>
          </button>
        </div>
      </div>

      <div className={style.sheet}>
        <ol className={style.steps}>
          {sections.map((section, index) => {
            const expanded = showAll || open === index;
            const checked = done.includes(index);
            const bodyId = `liturgia-parte-${index}`;
            return (
              <li key={`${readingId}/${section.id}`} className={style.step}>
                <span
                  className={`${style.step_mark} ${checked ? style.step_mark_done : expanded ? style.step_mark_open : ""}`}
                  aria-hidden="true"
                >
                  {checked ? "✓" : index + 1}
                </span>
                <div className={style.step_main}>
                  <h3 className={style.step_heading}>
                    <button
                      ref={(el) => { stepRefs.current[index] = el; }}
                      type="button"
                      className={style.step_btn}
                      aria-expanded={expanded}
                      aria-controls={expanded ? bodyId : undefined}
                      onClick={() => toggle(index)}
                    >
                      <span className={style.step_text}>
                        <span className={style.step_kicker}>{section.kicker}</span>
                        <span className={style.step_title}>{section.title}</span>
                      </span>
                      <span className={style.step_sign} aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </button>
                  </h3>
                  {expanded && (
                    <div id={bodyId} className={style.step_body} style={{ fontSize: `${textSize}px` }}>
                      {section.blocks.map((block, blockIndex) => (
                        <Block key={blockIndex} block={block}/>
                      ))}
                      {!showAll && (
                        <button type="button" className={style.next_btn} onClick={() => advance(index)}>
                          {index === total - 1 ? `Terminar ${hourTitle}` : "Continuar"}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {finished && (
          <div ref={amenRef} className={style.amen} tabIndex={-1}>
            <p className={style.amen_title}>Amén</p>
            <p className={style.amen_text}>Has completado {hourTitle}. Que el Señor te acompañe.</p>
          </div>
        )}
      </div>
    </div>
  );
};
