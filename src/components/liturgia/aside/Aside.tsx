import Link from "next/link";
import { COLOR_VALUES, HOURS } from "@/constants/liturgia";
import { menuOraciones } from "@/constants/menuOraciones";
import type { HourId } from "@/interfaces/liturgy";
import { getLiturgicalDay } from "@/util/liturgical-calendar";
import style from "./style.module.css";

interface Props {
  date: string;
  hour: HourId;
}

const urlOf = (id: string): string => menuOraciones.find((entry) => entry.id === id)?.link ?? "";

const INTERNAL_LINKS = [
  { label: "Consagración", href: "/oracion/consagracion" },
  { label: "Lectura del día", href: "/oracion/lectura-del-dia" },
];

const EXTERNAL_LINKS = [
  { label: "Santo Rosario", href: urlOf("rosario-004") },
  { label: "Oración por los enfermos", href: urlOf("enfermos-005") },
];

const ROMAN_WEEKS = ["I", "II", "III", "IV"];

export const LiturgiaAside = ({ date, hour }: Props) => {
  const day = getLiturgicalDay(date);
  const color = day.color.charAt(0).toUpperCase() + day.color.slice(1);

  return (
    <aside className={style.aside}>
      <div className={style.card}>
        <h3 className={style.card_title}>Las horas del día</h3>
        <ul className={style.hours}>
          {HOURS.map((entry) => (
            <li key={entry.id}>
              <Link
                className={`${style.hour} ${entry.id === hour ? style.hour_current : ""}`}
                href={`/oracion/liturgia-de-las-horas?fecha=${date}&hora=${entry.id}`}
                prefetch={false}
                aria-current={entry.id === hour ? "page" : undefined}
              >
                <span className={style.hour_time}>{entry.time}</span>
                <span className={style.hour_title}>{entry.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={style.season}>
        <p className={style.season_kicker}>Tiempo de la Iglesia</p>
        <h3 className={style.season_title}>{day.season}</h3>
        <dl className={style.season_list}>
          <div className={style.season_row}>
            <dt>Celebración</dt>
            <dd>{day.rank}</dd>
          </div>
          <div className={style.season_row}>
            <dt>Color litúrgico</dt>
            <dd>
              <span className={style.season_dot} style={{ background: COLOR_VALUES[day.color] }} aria-hidden="true"/>
              {color}
            </dd>
          </div>
          <div className={style.season_row}>
            <dt>Salterio</dt>
            <dd>{day.psalterWeek ? `Semana ${ROMAN_WEEKS[day.psalterWeek - 1]}` : "Propio del tiempo"}</dd>
          </div>
          <div className={style.season_row}>
            <dt>Ciclo dominical</dt>
            <dd>{day.sundayCycle}</dd>
          </div>
        </dl>
        <a className={style.season_link} href="#tiempo">Ver el año litúrgico</a>
      </div>

      <div className={style.card}>
        <h3 className={style.card_title}>Más en Oración</h3>
        <div className={style.more}>
          {INTERNAL_LINKS.map((link) => (
            <Link key={link.label} className={style.more_link} href={link.href}>
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
          {EXTERNAL_LINKS.map((link) => (
            <a key={link.label} className={style.more_link} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>

      <p className={style.credits}>
        Textos:{" "}
        <a href="https://liturgiadelashoras.github.io/" target="_blank" rel="noopener noreferrer">
          Liturgia de las Horas (liturgiadelashoras.github.io)
        </a>
        , según el calendario de Argentina. La celebración puede variar en Estados Unidos.
      </p>
    </aside>
  );
};
