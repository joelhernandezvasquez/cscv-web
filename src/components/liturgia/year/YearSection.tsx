'use client';

import Link from "next/link";
import { useState } from "react";
import { COLOR_VALUES, SEASONS } from "@/constants/liturgia";
import type { HourId, SeasonId } from "@/interfaces/liturgy";
import { getLiturgicalYear } from "@/util/liturgical-calendar";
import { getDateBounds } from "@/util/liturgical-date";
import style from "./style.module.css";

interface Props {
  date: string;
  today: string;
  hour: HourId;
  maxDays: number;
}

const DAY_MS = 864e5;

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

const format = (iso: string, options: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat("es", { ...options, timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

// "29 nov"
const shortDate = (iso: string): string =>
  `${format(iso, { day: "numeric" })} ${format(iso, { month: "long" }).slice(0, 3)}`;

// "29 de noviembre de 2026"
const longDate = (iso: string): string => format(iso, { day: "numeric", month: "long", year: "numeric" });

const shortName = (id: SeasonId): string => {
  if (id === "or1") return "Ordinario I";
  if (id === "or2") return "Ordinario II";
  return SEASONS[id].name;
};

export const LiturgiaYear = ({ date, today, hour, maxDays }: Props) => {
  const year = getLiturgicalYear(date);
  const current = year.seasons.find((season) => date >= season.start && date <= season.end) ?? year.seasons[0];

  // The chosen season belongs to the day on screen: another day starts from its own season.
  const [choice, setChoice] = useState<{ date: string; id: SeasonId } | null>(null);
  if (choice && choice.date !== date) setChoice(null);
  const chosenId = choice?.date === date ? choice.id : current.id;
  const chosen = year.seasons.find((season) => season.id === chosenId) ?? current;
  const season = SEASONS[chosen.id];

  const { min, max } = getDateBounds(today, maxDays);
  const canOpen = chosen.start >= min && chosen.start <= max;

  // Position of the middle of the selected day along the bar.
  const percent = ((daysBetween(year.start, date) + 0.5) / (daysBetween(year.start, year.end) + 1)) * 100;

  return (
    <section id="tiempo" className={style.year_section}>
      <div className={style.year_inner}>
        <p className={style.eyebrow}>
          Año litúrgico {year.start.slice(0, 4)}–{year.end.slice(0, 4)}
        </p>
        <h2 className={style.title}>El tiempo de la Iglesia</h2>
        <p className={style.intro}>
          La Iglesia recorre cada año el misterio de Cristo. Toca un tiempo para conocerlo e ir a su primer día.
        </p>

        <div className={style.timeline} aria-hidden="true">
          <span className={style.marker} style={{ left: `${percent}%`, transform: `translateX(-${percent}%)` }}>
            {date === today ? `Hoy, ${shortDate(date)}` : shortDate(date)}
          </span>
          <span className={style.needle} style={{ left: `calc(${percent}% - 1.5px)` }}/>
          <div className={style.bar}>
            {year.seasons.map(({ id, start, end }) => (
              <span
                key={id}
                className={id === chosen.id ? style.segment_chosen : style.segment}
                style={{ flex: `${daysBetween(start, end) + 1} 1 0`, background: COLOR_VALUES[SEASONS[id].color] }}
              />
            ))}
          </div>
        </div>

        <div className={style.seasons} role="group" aria-label="Tiempos litúrgicos">
          {year.seasons.map(({ id, start, end }) => (
            <button
              key={id}
              type="button"
              className={`${style.season} ${id === chosen.id ? style.season_chosen : ""}`}
              aria-pressed={id === chosen.id}
              onClick={() => setChoice({ date, id })}
            >
              <span className={style.dot} style={{ background: COLOR_VALUES[SEASONS[id].color] }} aria-hidden="true"/>
              <span className={style.season_text}>
                <span className={style.season_name}>{shortName(id)}</span>
                <span className={style.season_dates}>{shortDate(start)} – {shortDate(end)}</span>
              </span>
            </button>
          ))}
        </div>

        <div className={style.card} aria-live="polite">
          <div className={style.card_head}>
            <h3 className={style.card_title}>
              {chosen.id === "or1" || chosen.id === "or2" ? "Tiempo Ordinario" : season.name}
            </h3>
            <p className={style.card_meta}>
              Del {longDate(chosen.start)} al {longDate(chosen.end)}
              <br/>
              Color: {season.color}
            </p>
            {canOpen && (
              <Link
                className={style.card_link}
                href={`/oracion/liturgia-de-las-horas?fecha=${chosen.start}&hora=${hour}`}
                prefetch={false}
              >
                Ir al primer día
              </Link>
            )}
          </div>
          <div className={style.card_body}>
            <p className={style.card_description}>{season.description}</p>
            <p className={style.card_office}>{season.office}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
