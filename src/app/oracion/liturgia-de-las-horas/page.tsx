import { getLiturgyHour } from '@/actions/get-liturgy-hour';
import { heroFont } from '@/config/font.plugin';
import { DEFAULT_HOUR, HOURS } from '@/constants/liturgia';
import type { HourId } from '@/interfaces/liturgy';
import { getTodayNY, parseFecha } from '@/util/liturgical-date';
import { LiturgiaAside } from '@/components/liturgia/aside/Aside';
import { LiturgiaBoard } from '@/components/liturgia/board/Board';
import { LiturgiaHero } from '@/components/liturgia/hero/Hero';
import { LiturgiaYear } from '@/components/liturgia/year/YearSection';
import style from './style.module.css';

interface Props {
  searchParams: { fecha?: string; hora?: string };
}

// Enough to reach any day of the current liturgical year.
const MAX_DAYS = 400;

const parseHora = (value: string | undefined): HourId =>
  HOURS.find((hour) => hour.id === value)?.id ?? DEFAULT_HOUR;

const LiturgiaDeLasHoras = async ({ searchParams }: Props) => {
  const today = getTodayNY();
  const date = parseFecha(searchParams.fecha, MAX_DAYS);
  const hour = parseHora(searchParams.hora);

  const result = await getLiturgyHour(date, hour);

  return (
    <main className={`${heroFont.className} ${style.liturgia_page}`}>
      <LiturgiaHero date={date} today={today} hour={hour} maxDays={MAX_DAYS}/>
      <LiturgiaBoard date={date} hour={hour} result={result}>
        <LiturgiaAside date={date} hour={hour}/>
      </LiturgiaBoard>
      <LiturgiaYear date={date} today={today} hour={hour} maxDays={MAX_DAYS}/>
    </main>
  );
};

export default LiturgiaDeLasHoras;
