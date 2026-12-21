'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ConsagracionDay } from "@/constants/consagracion";
import style from "./style.module.css";

interface Props {
  days: ConsagracionDay[];
  heading: ReactNode;
  intro: string;
}

const MIN_SIZE = 16;
const MAX_SIZE = 27;
const STEP = 2;
const PANEL_ID = "consagracion-panel";

export const DayOfferings = ({ days, heading, intro }: Props) => {
  const [selected, setSelected] = useState(0);
  const [today, setToday] = useState<number | null>(null);
  const [textSize, setTextSize] = useState(19);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const interacted = useRef(false);

  // The visitor's weekday is only known in the browser. Server and first client
  // render both use Domingo with no "Hoy" label, so there is no hydration mismatch.
  useEffect(() => {
    const day = new Date().getDay();
    setToday(day);
    setSelected(day);
    const list = tablistRef.current;
    const tab = tabRefs.current[day];
    if (list && tab) list.scrollLeft = Math.max(0, tab.offsetLeft - 20);
  }, []);

  useEffect(() => {
    if (!interacted.current) return;
    tabRefs.current[selected]?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [selected]);

  const select = (index: number, focus = false) => {
    const next = (index + days.length) % days.length;
    interacted.current = true;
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
        select(days.length - 1, true);
        break;
    }
  };

  const current = days[selected];

  return (
    <div className={style.offerings}>
      <div className={style.offerings_header}>
        <div className={style.offerings_head_copy}>
          {heading}
          <p className={style.offerings_intro}>
            {intro}
            {today !== null && (
              <>
                {" "}Hoy es <strong>{days[today].name.toLowerCase()}</strong>.
              </>
            )}
          </p>
        </div>

        <div className={style.size_group} role="group" aria-label="Tamaño del texto">
          <button
            type="button"
            className={style.size_btn}
            aria-label="Texto más pequeño"
            disabled={textSize <= MIN_SIZE}
            onClick={() => setTextSize((s) => Math.max(MIN_SIZE, s - STEP))}
          >
            A−
          </button>
          <span className={style.size_label}>Texto</span>
          <button
            type="button"
            className={`${style.size_btn} ${style.size_btn_large}`}
            aria-label="Texto más grande"
            disabled={textSize >= MAX_SIZE}
            onClick={() => setTextSize((s) => Math.min(MAX_SIZE, s + STEP))}
          >
            A+
          </button>
        </div>
      </div>

      <div ref={tablistRef} className={style.tabs} role="tablist" aria-label="Días de la semana">
        {days.map((day, index) => {
          const isSelected = index === selected;
          const tag = day.culto.replace("Culto de ", "");
          return (
            <button
              key={day.name}
              ref={(el) => { tabRefs.current[index] = el; }}
              type="button"
              role="tab"
              id={`consagracion-tab-${index}`}
              aria-selected={isSelected}
              aria-controls={PANEL_ID}
              tabIndex={isSelected ? 0 : -1}
              className={`${style.tab} ${isSelected ? style.tab_selected : ""}`}
              onClick={() => select(index)}
              onKeyDown={onTabKeyDown}
            >
              <span className={style.tab_name}>{day.name}</span>
              <span className={style.tab_tag}>{index === today ? `Hoy · ${tag}` : tag}</span>
            </button>
          );
        })}
      </div>

      <article
        key={selected}
        id={PANEL_ID}
        className={style.panel}
        role="tabpanel"
        aria-labelledby={`consagracion-tab-${selected}`}
      >
        <div className={style.panel_side}>
          <p className={style.panel_day}>{current.name}</p>
          <h3 className={style.panel_title}>{current.culto}</h3>
          <p className={style.panel_count}>Día {selected + 1} de {days.length}</p>
          <div className={style.panel_arrows}>
            <button type="button" className={style.arrow} aria-label="Día anterior" onClick={() => select(selected - 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
            </button>
            <button type="button" className={style.arrow} aria-label="Día siguiente" onClick={() => select(selected + 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>
        </div>

        <div className={style.panel_body}>
          {current.paragraphs.map((paragraph) => (
            <p key={paragraph} className={style.panel_text} style={{ fontSize: `${textSize}px` }}>
              {paragraph}
            </p>
          ))}
          <div className={style.invocation}>
            <p className={style.invocation_text}>{current.invocation}</p>
            <p className={style.invocation_end}>ten piedad de nosotros.</p>
          </div>
        </div>
      </article>
    </div>
  );
};
