'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { DailyReading } from "@/interfaces/daily-readings";
import style from "./style.module.css";

interface Props {
  readings: DailyReading[];
  isToday: boolean;
  children?: ReactNode;
}

const MIN_SIZE = 16;
const MAX_SIZE = 24;
const PANEL_ID = "lectura-panel";

const countMinutes = (reading: DailyReading): number => {
  const words = reading.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

// "Cantar de los Cantares 2,8-14"; for the Pope the attribution is the whole citation.
const listCitation = (reading: DailyReading): string =>
  reading.kind === "pope" ? reading.cite : `${reading.title} ${reading.cite}`.trim();

export const ReadingsBoard = ({ readings, isToday, children }: Props) => {
  const [selected, setSelected] = useState(0);
  const [textSize, setTextSize] = useState(19);
  const [shared, setShared] = useState(false);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sharedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = readings.length;
  const current = readings[selected];

  // Keep the selected tab visible inside its own scrolling bar (never scrolls the page).
  useEffect(() => {
    const list = tablistRef.current;
    const tab = tabRefs.current[selected];
    if (!list || !tab) return;
    const left = tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [selected]);

  useEffect(() => () => {
    if (sharedTimer.current) clearTimeout(sharedTimer.current);
  }, []);

  const select = (index: number, focus = false) => {
    const next = (index + total) % total;
    setSelected(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        select(selected + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        select(selected - 1, true);
        break;
      case "Home":
        event.preventDefault();
        select(0, true);
        break;
      case "End":
        event.preventDefault();
        select(total - 1, true);
        break;
    }
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      return; // no clipboard access: nothing visible happens
    }
    setShared(true);
    if (sharedTimer.current) clearTimeout(sharedTimer.current);
    sharedTimer.current = setTimeout(() => setShared(false), 1800);
  };

  if (!current) return null;

  const previous = readings[(selected + total - 1) % total];
  const next = readings[(selected + 1) % total];

  return (
    <div className={style.board}>
      <article className={style.article}>
        <div ref={tablistRef} className={style.tabs} role="tablist" aria-label="Lecturas">
          {readings.map((reading, index) => {
            const isSelected = index === selected;
            return (
              <button
                key={reading.kind}
                ref={(el) => { tabRefs.current[index] = el; }}
                type="button"
                role="tab"
                id={`lectura-tab-${index}`}
                aria-selected={isSelected}
                aria-controls={PANEL_ID}
                tabIndex={isSelected ? 0 : -1}
                className={`${style.tab} ${isSelected ? style.tab_selected : ""}`}
                onClick={() => select(index)}
                onKeyDown={onTabKeyDown}
              >
                {reading.label}
              </button>
            );
          })}
        </div>

        <div className={style.tools}>
          <span className={style.tools_time}>Lectura de {countMinutes(current)} min aprox.</span>
          <div className={style.tools_actions}>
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

        <div
          key={current.kind}
          id={PANEL_ID}
          className={style.panel}
          role="tabpanel"
          aria-labelledby={`lectura-tab-${selected}`}
        >
          <p className={style.panel_kicker}>{current.kicker}</p>
          <h2 className={style.panel_title}>{current.title}</h2>
          {current.cite && <p className={style.panel_cite}>{current.cite}</p>}

          <div className={style.panel_text} style={{ fontSize: `${textSize}px` }}>
            {current.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={current.kind === "psalm" ? style.panel_verse : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {current.closing && <p className={style.panel_closing}>{current.closing}</p>}
        </div>

        {total > 1 && (
          <div className={style.footer_bar}>
            <button type="button" className={style.footer_prev} onClick={() => select(selected - 1)}>
              ← {previous.label}
            </button>
            <button type="button" className={style.footer_next} onClick={() => select(selected + 1)}>
              {next.label} →
            </button>
          </div>
        )}
      </article>

      <aside className={style.aside}>
        <div className={style.list_card}>
          <h3 className={style.list_title}>{isToday ? "Lecturas de hoy" : "Lecturas del día"}</h3>
          <div className={style.list}>
            {readings.map((reading, index) => (
              <button
                key={reading.kind}
                type="button"
                className={`${style.list_item} ${index === selected ? style.list_item_selected : ""}`}
                aria-current={index === selected ? "true" : undefined}
                onClick={() => select(index)}
              >
                <span className={style.list_label}>{reading.label}</span>
                <span className={style.list_cite}>{listCitation(reading)}</span>
              </button>
            ))}
          </div>
        </div>
        {children}
      </aside>
    </div>
  );
};
