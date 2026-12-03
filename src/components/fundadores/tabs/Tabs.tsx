'use client';

/* eslint-disable @next/next/no-img-element */
import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import { FOUNDERS, FounderId } from "@/constants/fundadores";
import style from "./style.module.css";

interface FundadoresTabsProps {
  panels: Record<FounderId, ReactNode>;
}

const DEFAULT_FOUNDER: FounderId = 'tardif';

const isFounderId = (value: string): value is FounderId =>
  FOUNDERS.some(founder => founder.id === value);

export const FundadoresTabs = ({ panels }: FundadoresTabsProps) => {
  const [active, setActive] = useState<FounderId>(DEFAULT_FOUNDER);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<FounderId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      setActive(isFounderId(hash) ? hash : DEFAULT_FOUNDER);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const select = (id: FounderId, scrollTarget: 'bar' | 'top') => {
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
    const next = FOUNDERS[(index + step + FOUNDERS.length) % FOUNDERS.length];
    select(next.id, 'bar');
    tabRefs.current[next.id]?.focus();
  };

  const activeIndex = FOUNDERS.findIndex(founder => founder.id === active);
  const nextFounder = FOUNDERS[(activeIndex + 1) % FOUNDERS.length];

  return (
    <div ref={rootRef} className={style.tabs_root}>
      <div className={style.tabs_bar}>
        <div className={style.tabs_bar_inner} role="tablist" aria-label="Fundadores">
          {FOUNDERS.map((founder, index) => {
            const isActive = founder.id === active;
            return (
              <button
                key={founder.id}
                ref={node => { tabRefs.current[founder.id] = node; }}
                type="button"
                role="tab"
                id={`fundador-tab-${founder.id}`}
                aria-selected={isActive}
                aria-controls={`fundador-panel-${founder.id}`}
                tabIndex={isActive ? 0 : -1}
                className={isActive ? style.tabs_chip_active : style.tabs_chip}
                onClick={() => select(founder.id, 'bar')}
                onKeyDown={event => onKeyDown(event, index)}
              >
                <img
                  className={style.tabs_chip_photo}
                  src={founder.image}
                  alt=""
                  style={{ objectPosition: founder.imagePosition }}
                />
                <span className={style.tabs_chip_name}>{founder.chipName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {FOUNDERS.map(founder => (
        <div
          key={founder.id}
          role="tabpanel"
          id={`fundador-panel-${founder.id}`}
          aria-labelledby={`fundador-tab-${founder.id}`}
          hidden={founder.id !== active}
        >
          {panels[founder.id]}
        </div>
      ))}

      <div className={style.tabs_next_wrap}>
        <button
          type="button"
          className={style.tabs_next}
          onClick={() => select(nextFounder.id, 'top')}
        >
          <span className={style.tabs_next_who}>
            <img
              className={style.tabs_next_photo}
              src={nextFounder.image}
              alt={`Foto de ${nextFounder.fullName}`}
              style={{ objectPosition: nextFounder.imagePosition }}
            />
            <span className={style.tabs_next_text}>
              <span className={style.tabs_next_label}>Siguiente fundador</span>
              <span className={style.tabs_next_name}>{nextFounder.fullName}</span>
            </span>
          </span>
          <span className={style.tabs_next_arrow} aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};
