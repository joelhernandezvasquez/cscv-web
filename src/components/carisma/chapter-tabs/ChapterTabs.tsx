'use client';

import { KeyboardEvent, ReactNode, createContext, useContext, useEffect, useRef, useState } from "react";
import { CARISMA_CHAPTERS, ChapterId } from "@/constants/carisma";
import style from "./style.module.css";

interface CarismaChapterTabsProps {
  panels: Record<ChapterId, ReactNode>;
}

type ScrollTarget = 'bar' | 'top';

const DEFAULT_CHAPTER: ChapterId = 'contemplacion';

const isChapterId = (value: string): value is ChapterId =>
  CARISMA_CHAPTERS.some(chapter => chapter.id === value);

const ChapterContext = createContext<((id: ChapterId, scrollTarget: ScrollTarget) => void) | null>(null);

export const CarismaChapterTabs = ({ panels }: CarismaChapterTabsProps) => {
  const [active, setActive] = useState<ChapterId>(DEFAULT_CHAPTER);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<ChapterId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      setActive(isChapterId(hash) ? hash : DEFAULT_CHAPTER);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const select = (id: ChapterId, scrollTarget: ScrollTarget) => {
    setActive(id);
    window.history.replaceState(window.history.state, '', `#${id}`);

    if (scrollTarget === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const root = rootRef.current;
    if (!root) return;
    const rootTop = root.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > rootTop + 200) {
      window.scrollTo({ top: rootTop, behavior: 'smooth' });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = CARISMA_CHAPTERS[(index + step + CARISMA_CHAPTERS.length) % CARISMA_CHAPTERS.length];
    select(next.id, 'bar');
    tabRefs.current[next.id]?.focus();
  };

  return (
    <ChapterContext.Provider value={select}>
      <div ref={rootRef} className={style.tabs_root}>
        <div className={style.tabs_bar}>
          <div className={style.tabs_bar_inner} role="tablist" aria-label="Las tres vocaciones">
            {CARISMA_CHAPTERS.map((chapter, index) => {
              const isActive = chapter.id === active;
              return (
                <button
                  key={chapter.id}
                  ref={node => { tabRefs.current[chapter.id] = node; }}
                  type="button"
                  role="tab"
                  id={`carisma-tab-${chapter.id}`}
                  aria-selected={isActive}
                  aria-controls={`carisma-panel-${chapter.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={isActive ? style.tabs_card_active : style.tabs_card}
                  onClick={() => select(chapter.id, 'bar')}
                  onKeyDown={event => onKeyDown(event, index)}
                >
                  <span className={style.tabs_card_numeral}>{chapter.numeral}</span>
                  <span className={style.tabs_card_title}>{chapter.title}</span>
                  <span className={style.tabs_card_tag}>{chapter.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {CARISMA_CHAPTERS.map(chapter => (
          <div
            key={chapter.id}
            role="tabpanel"
            id={`carisma-panel-${chapter.id}`}
            aria-labelledby={`carisma-tab-${chapter.id}`}
            hidden={chapter.id !== active}
          >
            {panels[chapter.id]}
          </div>
        ))}
      </div>
    </ChapterContext.Provider>
  );
};

interface ChapterLinkProps {
  to: ChapterId;
  children: ReactNode;
}

/* Button that jumps to another chapter. It must be rendered inside CarismaChapterTabs. */
export const ChapterLink = ({ to, children }: ChapterLinkProps) => {
  const select = useContext(ChapterContext);
  return (
    <button
      type="button"
      className={style.chapter_link}
      onClick={() => select?.(to, 'top')}
    >
      {children}
    </button>
  );
};
