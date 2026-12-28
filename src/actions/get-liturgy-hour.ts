import type { HourId, LiturgyResult } from "@/interfaces/liturgy";
import { parseLiturgy } from "@/util/parse-liturgy";

const SOURCE_URL = 'https://liturgiadelashoras.github.io/sync';
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// "2026-12-28" -> ".../sync/2026/dic/28"
const dayUrl = (date: string): string => {
  const [year, month, day] = date.split('-');
  return `${SOURCE_URL}/${year}/${MONTHS[Number(month) - 1]}/${day}`;
};

const request = (url: string): Promise<Response> =>
  fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });

// The source answers 503 now and then, so a server error gets one more try.
const fetchPage = async (url: string): Promise<{ status: number; html: string }> => {
  let response = await request(url);
  if (response.status >= 500) response = await request(url);
  return { status: response.status, html: response.ok ? await response.text() : '' };
};

// On days with a choice of celebrations the index links to "1/index.htm", "2/index.htm"…
// The option for other countries wins over the one for Argentina.
const pickFolder = (index: string): string | null => {
  const other = index.search(/otros\s+pa(&iacute;|í)ses/i);
  const link = /href\s*=\s*["']?(\d+)\/index\.htm/i;
  const match = (other >= 0 ? index.slice(other).match(link) : null) ?? index.match(link);
  return match?.[1] ?? null;
};

export const getLiturgyHour = async (date: string, hour: HourId): Promise<LiturgyResult> => {
  const base = dayUrl(date);

  try {
    let page = await fetchPage(`${base}/${hour}.htm`);

    if (page.status === 404) {
      const index = await fetchPage(`${base}/index.htm`);
      if (index.status === 404) return { status: 'unpublished' };
      const folder = pickFolder(index.html);
      if (!folder) return { status: 'error' };
      page = await fetchPage(`${base}/${folder}/${hour}.htm`);
    }

    const sections = parseLiturgy(page.html, hour);
    return sections.length > 0 ? { status: 'ok', sections } : { status: 'error' };
  } catch {
    return { status: 'error' };
  }
};
