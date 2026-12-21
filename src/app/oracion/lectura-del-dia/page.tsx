import { heroFont } from '@/config/font.plugin';
import { getDailyReadings } from '@/actions/get-daily-readings';
import { getPopeComment } from '@/actions/get-pope-comment';
import { LECTURA_LABELS } from '@/constants/lecturas';
import type { DailyReading } from '@/interfaces/daily-readings';
import { getTodayNY, parseFecha } from '@/util/liturgical-date';
import { LecturasHero } from '@/components/lecturas/hero/Hero';
import { ReadingsBoard } from '@/components/lecturas/board/ReadingsBoard';
import { LecturasAside } from '@/components/lecturas/aside/Aside';
import { ReadingsError } from '@/components/lecturas/error/ReadingsError';
import style from './style.module.css';

interface Props {
  searchParams: { fecha?: string };
}

const LecturaDelDia = async ({ searchParams }: Props) => {
  const today = getTodayNY();
  const date = parseFecha(searchParams.fecha);

  // Both sources are fetched in parallel. The Pope's comment is optional.
  const [readings, pope] = await Promise.all([getDailyReadings(date), getPopeComment(date)]);

  // The Pope's tab goes last, and only when the RSS has a commentary for this day.
  const popeReading: DailyReading | null = pope
    ? {
        kind: 'pope',
        label: LECTURA_LABELS.pope.label,
        kicker: LECTURA_LABELS.pope.kicker,
        title: 'Palabras del Papa',
        cite: pope.attribution,
        paragraphs: pope.paragraphs,
        closing: LECTURA_LABELS.pope.closing,
      }
    : null;

  return (
    <main className={`${heroFont.className} ${style.lectura_page}`}>
      <LecturasHero date={date} today={today} dayName={readings?.dayName ?? null}/>
      {readings ? (
        <ReadingsBoard
          key={date}
          readings={popeReading ? [...readings.readings, popeReading] : readings.readings}
          isToday={date === today}
        >
          <LecturasAside/>
        </ReadingsBoard>
      ) : (
        <ReadingsError/>
      )}
    </main>
  );
};

export default LecturaDelDia;
