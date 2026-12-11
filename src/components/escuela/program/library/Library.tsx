'use client';

import { useRef, useState } from "react";
import type { EscuelaLevel } from "@/constants/escuela";
import style from "./style.module.css";

interface EscuelaLibraryProps {
  levels: EscuelaLevel[];
  courseDesc: Record<string, string>;
}

const pad = (index: number) => String(index + 1).padStart(2, '0');
const blockClass = (index: number) => style[`block_${index}`];

interface CarouselProps {
  level: EscuelaLevel;
  index: number;
}

const BlockCarousel = ({ level, index }: CarouselProps) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollRow = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className={`${style.carousel} ${blockClass(index)}`}>
      <div className={style.carousel_head}>
        <div className={style.carousel_head_text}>
          <p className={style.carousel_eyebrow}>
            <span className={style.carousel_dot} aria-hidden="true"/>
            {level.label} · {level.courses.length} cursos
          </p>
          <h3 className={style.carousel_title}>{level.title}</h3>
          <p className={style.carousel_desc}>{level.description}</p>
        </div>

        <div className={style.carousel_arrows}>
          <button type="button" className={style.carousel_arrow} aria-label="Anterior" onClick={() => scrollRow(-1)}>←</button>
          <button type="button" className={style.carousel_arrow} aria-label="Siguiente" onClick={() => scrollRow(1)}>→</button>
        </div>
      </div>

      <div
        ref={rowRef}
        className={style.carousel_row}
        role="region"
        aria-label={`Cursos del ${level.label.toLowerCase()}`}
        tabIndex={0}
      >
        {level.courses.map((course, courseIndex) => (
          <article key={course.name} className={style.course}>
            <div className={style.course_card}>
              <span className={style.course_watermark} aria-hidden="true">{pad(courseIndex)}</span>
              <span className={style.course_kicker}>Curso {pad(courseIndex)}</span>
              <span className={style.course_name}>{course.name}</span>
            </div>
            <p className={style.course_objective}>{course.objective}</p>
            {course.step && <span className={style.course_step}>{course.step}</span>}
          </article>
        ))}
      </div>
    </div>
  );
};

export const EscuelaLibrary = ({ levels, courseDesc }: EscuelaLibraryProps) => {
  const [selected, setSelected] = useState<[number, number]>([0, 0]);
  const [openBlock, setOpenBlock] = useState(0);

  const [blockIndex, courseIndex] = selected;
  const level = levels[blockIndex];
  const course = level.courses[courseIndex];
  const description = courseDesc[course.name];
  const isFirst = blockIndex === 0 && courseIndex === 0;
  const eyebrow = `${isFirst ? 'Empieza aquí · ' : ''}${level.label} · Curso ${pad(courseIndex)}`;

  return (
    <div className={style.library}>
      <div className={style.library_layout}>
        <div className={`${style.feature} ${blockClass(blockIndex)}`} aria-live="polite" aria-atomic="true">
          <span className={style.feature_watermark} aria-hidden="true">{pad(courseIndex)}</span>

          <div key={`${blockIndex}-${courseIndex}`} className={style.feature_body}>
            <p className={style.feature_eyebrow}>{eyebrow}</p>
            <p className={style.feature_name}>{course.name}</p>
            <p className={style.feature_label}>Este curso forma</p>
            <p className={style.feature_objective}>{course.objective}</p>
            {description && <p className={style.feature_desc}>{description}</p>}
            {course.step && <span className={style.feature_step}>{course.step}</span>}
          </div>

          <div className={style.feature_actions}>
            <a className={style.feature_primary} href="#contacto">Inscríbete</a>
            <a className={style.feature_secondary} href="tel:7186471017">(718) 647-1017</a>
          </div>
        </div>

        <div className={style.accordion}>
          {levels.map((item, index) => {
            const expanded = openBlock === index;
            return (
              <div key={item.title} className={`${style.block} ${blockClass(index)} ${expanded ? style.block_open : ''}`}>
                <button
                  type="button"
                  id={`escuela-block-${index}`}
                  className={style.block_button}
                  aria-expanded={expanded}
                  aria-controls={`escuela-block-panel-${index}`}
                  onClick={() => setOpenBlock(expanded ? -1 : index)}
                >
                  <span className={style.block_number}>{pad(index)}</span>
                  <span className={style.block_text}>
                    <span className={style.block_title}>{item.title}</span>
                    <span className={style.block_meta}>{item.label} · {item.courses.length} cursos</span>
                  </span>
                  <span className={`${style.block_arrow} ${expanded ? style.block_arrow_open : ''}`} aria-hidden="true">↓</span>
                </button>

                <div
                  id={`escuela-block-panel-${index}`}
                  role="region"
                  aria-labelledby={`escuela-block-${index}`}
                  className={style.block_panel}
                  hidden={!expanded}
                >
                  {item.courses.map((entry, entryIndex) => {
                    const active = blockIndex === index && courseIndex === entryIndex;
                    return (
                      <button
                        key={entry.name}
                        type="button"
                        className={`${style.entry} ${active ? style.entry_active : ''}`}
                        aria-pressed={active}
                        onClick={() => setSelected([index, entryIndex])}
                      >
                        <span className={style.entry_index}>{pad(entryIndex)}</span>
                        <span className={style.entry_name}>{entry.name}</span>
                        <span className={style.entry_dot} aria-hidden="true"/>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {levels.map((item, index) => (
        <BlockCarousel key={item.title} level={item} index={index}/>
      ))}
    </div>
  );
};
