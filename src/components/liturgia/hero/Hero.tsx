import Link from "next/link";
import { COLOR_VALUES } from "@/constants/liturgia";
import type { HourId } from "@/interfaces/liturgy";
import { getLiturgicalDay } from "@/util/liturgical-calendar";
import { formatDateLong } from "@/util/liturgical-date";
import { LiturgiaDayNav } from "../day-nav/DayNav";
import style from "./style.module.css";

interface Props {
  date: string;
  today: string;
  hour: HourId;
  maxDays: number;
}

export const LiturgiaHero = ({ date, today, hour, maxDays }: Props) => {
  const day = getLiturgicalDay(date);

  return (
    <section id="liturgia" className={style.hero_section}>
      <div className={style.hero_inner}>
        <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <span>Oración</span>
          <span aria-hidden="true">/</span>
          <span className={style.hero_crumb_current} aria-current="page">Liturgia de las Horas</span>
        </nav>

        <div className={style.hero_row}>
          <div className={style.hero_copy}>
            <span className={style.hero_day_pill}>
              <span className={style.hero_day_dot} style={{ background: COLOR_VALUES[day.color] }} aria-hidden="true"/>
              {day.name}
            </span>
            <h1 className={style.hero_title}>Liturgia de las Horas</h1>
            <p className={style.hero_date}>
              <strong>{formatDateLong(date)}</strong>
              {date === today ? (
                <span className={style.hero_today}>Hoy</span>
              ) : (
                <Link className={style.hero_back} href={`/oracion/liturgia-de-las-horas?fecha=${today}&hora=${hour}`} prefetch={false}>
                  Volver a hoy
                </Link>
              )}
            </p>
          </div>

          <LiturgiaDayNav date={date} today={today} hour={hour} maxDays={maxDays}/>
        </div>
      </div>
    </section>
  );
};
