import type { PopeComment } from "@/interfaces/daily-readings";
import { decodeEntities, htmlToText } from "@/util/html-text";

const VATICAN_RSS_URL = 'https://www.vaticannews.va/es/evangelio-de-hoy.rss.xml';

// The feed has one item per day (today and the 14 previous days). Its link ends in /YYYY/MM/DD.html.
// The last <p> of the item is the Pope's commentary and ends with "(<author>, <source and date>)".
export const getPopeComment = async (date: string): Promise<PopeComment | null> => {
  try {
    const response = await fetch(VATICAN_RSS_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const xml = await response.text();

    const suffix = `/${date.replace(/-/g, '/')}.html`;
    const item = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g))
      .map((match) => match[1])
      .find((block) => {
        const link = block.match(/<link>\s*([^<\s]+)\s*<\/link>/);
        return link?.[1].endsWith(suffix);
      });
    if (!item) return null;

    const description = item.match(/<description>([\s\S]*?)<\/description>/)?.[1];
    if (!description) return null;
    const html = description.replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '');

    const blocks = Array.from(html.matchAll(/<p>([\s\S]*?)<\/p>/gi)).map((match) => match[1]);
    const last = blocks[blocks.length - 1];
    if (!last) return null;

    const text = htmlToText(decodeEntities(last)).replace(/\s+/g, ' ').trim();
    const match = text.match(/^([\s\S]*?)\s*\(([^()]+)\)\s*\.?$/);
    if (!match) return null;

    const body = match[1].trim();
    const attribution = match[2].trim();
    if (!body || !attribution) return null;

    return { paragraphs: [body], attribution };
  } catch {
    return null;
  }
};
