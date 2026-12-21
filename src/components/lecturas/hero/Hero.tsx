import Link from "next/link";
import { formatDateLong } from "@/util/liturgical-date";
import { LecturasDayNav } from "../day-nav/DayNav";
import style from "./style.module.css";

interface Props {
  date: string;
  today: string;
  dayName: string | null;
}

export const LecturasHero = ({ date, today, dayName }: Props) => {
  return (
    <section id="lectura" className={style.hero_section}>
      <div className={style.hero_inner}>
        <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <span>Oración</span>
          <span aria-hidden="true">/</span>
          <span className={style.hero_crumb_current} aria-current="page">Lectura del día</span>
        </nav>

        <div className={style.hero_row}>
          <div className={style.hero_copy}>
            {dayName && (
              <span className={style.hero_day_pill}>
                <span className={style.hero_day_dot} aria-hidden="true"/>
                {dayName}
              </span>
            )}
            <h1 className={style.hero_title}>Lectura del Día</h1>
            <p className={style.hero_date}>
              <strong>{formatDateLong(date)}</strong>
              {date === today && <span className={style.hero_today}>Hoy</span>}
            </p>
          </div>

          <LecturasDayNav date={date} today={today}/>
        </div>
      </div>
    </section>
  );
};
