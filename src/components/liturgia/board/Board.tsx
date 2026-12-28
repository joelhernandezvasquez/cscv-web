import Link from "next/link";
import type { ReactNode } from "react";
import { FIXED_PARTS, HOURS } from "@/constants/liturgia";
import type { HourId, LiturgyResult, LiturgySection } from "@/interfaces/liturgy";
import { getLiturgicalDay } from "@/util/liturgical-calendar";
import { LiturgiaNotice } from "../notice/Notice";
import { HourReader } from "../reader/HourReader";
import style from "./style.module.css";

interface Props {
  date: string;
  hour: HourId;
  result: LiturgyResult;
  children?: ReactNode;
}

const hourHref = (date: string, hour: HourId) => `/oracion/liturgia-de-las-horas?fecha=${date}&hora=${hour}`;

// The fixed parts of an hour. "Aleluya" is not said in Lent.
const fixedParts = (date: string, hour: HourId): LiturgySection[] => {
  if (getLiturgicalDay(date).seasonId !== "cua") return FIXED_PARTS[hour];
  return FIXED_PARTS[hour].map((section) => ({
    ...section,
    blocks: section.blocks.map((block) => ({ ...block, text: block.text.replace(" Aleluya.", "") })),
  }));
};

export const LiturgiaBoard = ({ date, hour, result, children }: Props) => {
  const index = HOURS.findIndex((entry) => entry.id === hour);
  const current = HOURS[index];
  const previous = HOURS[(index + HOURS.length - 1) % HOURS.length];
  const next = HOURS[(index + 1) % HOURS.length];

  return (
    <section className={style.board} aria-label="Oración de las horas">
      <article className={style.article}>
        <nav className={style.tabs} aria-label="Horas del día">
          {HOURS.map((entry) => (
            <Link
              key={entry.id}
              className={`${style.tab} ${entry.id === hour ? style.tab_selected : ""}`}
              href={hourHref(date, entry.id)}
              scroll={false}
              prefetch={false}
              aria-current={entry.id === hour ? "page" : undefined}
            >
              {entry.title}
            </Link>
          ))}
        </nav>

        <header className={style.heading}>
          <p className={style.heading_time}>{current.time}</p>
          <h2 className={style.heading_title}>{current.title}</h2>
          <p className={style.heading_text}>{current.description}</p>
        </header>

        {result.status !== "ok" && <LiturgiaNotice status={result.status}/>}

        <HourReader
          readingId={`${date}/${hour}`}
          hourTitle={current.title}
          sections={result.status === "ok" ? result.sections : fixedParts(date, hour)}
        />

        <div className={style.footer_bar}>
          <Link className={style.footer_prev} href={hourHref(date, previous.id)} prefetch={false}>
            ← {previous.title}
          </Link>
          <Link className={style.footer_next} href={hourHref(date, next.id)} prefetch={false}>
            {next.title} →
          </Link>
        </div>
      </article>
      {children}
    </section>
  );
};
