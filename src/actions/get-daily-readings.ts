import type { DailyReading, DailyReadings, ReadingKind } from "@/interfaces/daily-readings";
import { LECTURA_LABELS } from "@/constants/lecturas";
import { htmlToText, textToParagraphs } from "@/util/html-text";
import { toCompactDate } from "@/util/liturgical-date";

const EVANGELIZO_URL = 'https://feed.evangelizo.org/v2/reader.php';

// Evangelizo content codes, in the order the tabs are shown.
const CONTENT: { kind: Exclude<ReadingKind, 'pope'>; code: string }[] = [
  { kind: 'first', code: 'FR' },
  { kind: 'psalm', code: 'PS' },
  { kind: 'second', code: 'SR' },
  { kind: 'gospel', code: 'GSP' },
];

const fetchEvangelizo = async (date: string, type: string, content?: string): Promise<string> => {
  const url = new URL(EVANGELIZO_URL);
  url.searchParams.set('date', toCompactDate(date));
  url.searchParams.set('lang', 'SP');
  url.searchParams.set('type', type);
  if (content) url.searchParams.set('content', content);

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return '';
    const text = await response.text();
    // Evangelizo answers 200 with an HTML error page when the date is more than 30 days from today.
    return /^\s*<!DOCTYPE|Reader Evangelizo Error/i.test(text) ? '' : text;
  } catch {
    return '';
  }
};

// "Evangelio según San Lucas <font dir="ltr">1,39-45.</font>" -> heading + citation
const parseHeading = (html: string): { title: string; cite: string } => {
  const match = html.match(/^([\s\S]*?)<font[^>]*>([\s\S]*?)<\/font>/i);
  const title = htmlToText(match ? match[1] : html).replace(/\s+/g, ' ').trim();
  const cite = match ? htmlToText(match[2]).replace(/\s+/g, ' ').trim().replace(/\.$/, '') : '';
  return { title, cite };
};

// The text ends with a promo footer ("Extraído de la Biblia: …") that is not part of the reading.
const stripFooter = (html: string): string => html.split(/Extraído de la Biblia/i)[0];

export const getDailyReadings = async (date: string): Promise<DailyReadings | null> => {
  const [dayNameHtml, ...pairs] = await Promise.all([
    fetchEvangelizo(date, 'liturgic_t'),
    ...CONTENT.flatMap(({ code }) => [
      fetchEvangelizo(date, 'reading_lt', code),
      fetchEvangelizo(date, 'reading', code),
    ]),
  ]);

  const readings: DailyReading[] = [];
  CONTENT.forEach(({ kind }, index) => {
    const headingHtml = pairs[index * 2];
    const textHtml = pairs[index * 2 + 1];
    const text = htmlToText(stripFooter(textHtml));
    const paragraphs = textToParagraphs(text, kind === 'psalm');
    if (!headingHtml.trim() || paragraphs.length === 0) return;

    const { title, cite } = parseHeading(headingHtml);
    const labels = LECTURA_LABELS[kind];
    readings.push({
      kind,
      label: labels.label,
      kicker: labels.kicker,
      title,
      cite,
      paragraphs,
      closing: labels.closing,
    });
  });

  const hasGospel = readings.some((reading) => reading.kind === 'gospel');
  const hasFirst = readings.some((reading) => reading.kind === 'first');
  if (!hasGospel && !hasFirst) return null;

  const dayName = htmlToText(dayNameHtml).replace(/\s+/g, ' ').trim();
  return { date, dayName: dayName || null, readings };
};
