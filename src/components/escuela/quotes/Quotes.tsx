'use client';

import { useState } from "react";
import type { EscuelaQuote } from "@/constants/escuela";
import style from "./style.module.css";

interface EscuelaQuotesProps {
  quotes: EscuelaQuote[];
}

const pad = (value: number) => String(value).padStart(2, '0');

export const EscuelaQuotes = ({ quotes }: EscuelaQuotesProps) => {
  const [current, setCurrent] = useState(0);
  const total = quotes.length;

  const goTo = (index: number) => setCurrent((index + total) % total);

  return (
    <section className={style.quotes_section}>
      <div className={style.quotes_inner}>
        <div className={style.quotes_side}>
          <p className={style.quotes_eyebrow}>La Palabra que nos guía</p>
          <p className={style.quotes_counter}>{pad(current + 1)} / {pad(total)}</p>
        </div>

        <div className={style.quotes_main}>
          <div className={style.quotes_stage} aria-live="polite" aria-atomic="true">
            {quotes.map((quote, index) => (
              <figure key={quote.source} className={style.quote} hidden={index !== current}>
                <blockquote className={style.quote_text}>“{quote.text}”</blockquote>
                <figcaption className={style.quote_source}>{quote.source}</figcaption>
              </figure>
            ))}
          </div>

          <div className={style.quotes_controls}>
            <div className={style.quotes_dots}>
              {quotes.map((quote, index) => (
                <button
                  key={quote.source}
                  type="button"
                  className={style.quotes_dot_button}
                  aria-label={`Cita ${index + 1} de ${total}`}
                  aria-current={index === current}
                  onClick={() => goTo(index)}
                >
                  <span className={`${style.quotes_dot} ${index === current ? style.quotes_dot_active : ''}`}/>
                </button>
              ))}
            </div>

            <div className={style.quotes_arrows}>
              <button type="button" className={style.quotes_arrow} aria-label="Anterior" onClick={() => goTo(current - 1)}>←</button>
              <button type="button" className={style.quotes_arrow} aria-label="Siguiente" onClick={() => goTo(current + 1)}>→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
