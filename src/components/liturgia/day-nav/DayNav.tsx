import Link from "next/link";
import { COLOR_VALUES } from "@/constants/liturgia";
import type { HourId } from "@/interfaces/liturgy";
import { getLiturgicalDay } from "@/util/liturgical-calendar";
import {
  formatDayLabel,
  getDateBounds,
  getDayNumber,
  getShortDay,
  getWeek,
  shiftDate,
} from "@/util/liturgical-date";
import style from "./style.module.css";

interface Props {
  date: string;
  today: string;
  hour: HourId;
  maxDays: number;
}

const BASE_PATH = "/oracion/liturgia-de-las-horas";

const Arrow = ({ direction, href, disabled }: { direction: "prev" | "next"; href: string; disabled: boolean }) => {
  const label = direction === "prev" ? "Día anterior" : "Día siguiente";
  const icon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={direction === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}/>
    </svg>
  );

  if (disabled) {
    return (
      <span className={`${style.nav_arrow} ${style.nav_disabled}`} role="img" aria-label={`${label} (no disponible)`}>
        {icon}
      </span>
    );
  }
  return (
    <Link className={style.nav_arrow} href={href} prefetch={false} aria-label={label}>
      {icon}
    </Link>
  );
};

export const LiturgiaDayNav = ({ date, today, hour, maxDays }: Props) => {
  const dayHref = (iso: string) => `${BASE_PATH}?fecha=${iso}&hora=${hour}`;
  const { min, max } = getDateBounds(today, maxDays);
  const prev = shiftDate(date, -1);
  const next = shiftDate(date, 1);

  return (
    <div className={style.nav}>
      <Arrow direction="prev" href={dayHref(prev)} disabled={prev < min}/>

      <div className={style.nav_week} role="group" aria-label="Semana">
        {getWeek(date).map((day) => {
          const selected = day === date;
          const unavailable = day < min || day > max;
          const { name, color } = getLiturgicalDay(day);
          const label = `${formatDayLabel(day)}, ${name}${day === today ? ", hoy" : ""}`;
          const content = (
            <>
              <span className={style.nav_short}>{getShortDay(day)}</span>
              <span className={style.nav_number}>{getDayNumber(day)}</span>
              <span className={style.nav_dot} style={{ background: COLOR_VALUES[color] }} aria-hidden="true"/>
            </>
          );
          const className = `${style.nav_day} ${selected ? style.nav_day_selected : ""} ${day === today ? style.nav_day_today : ""} ${unavailable ? style.nav_disabled : ""}`;

          if (unavailable) {
            return (
              <span key={day} className={className} role="img" aria-label={`${label} (no disponible)`}>
                {content}
              </span>
            );
          }
          return (
            <Link
              key={day}
              className={className}
              href={dayHref(day)}
              prefetch={false}
              aria-label={label}
              aria-current={selected ? "date" : undefined}
            >
              {content}
            </Link>
          );
        })}
      </div>

      <Arrow direction="next" href={dayHref(next)} disabled={next > max}/>
    </div>
  );
};
