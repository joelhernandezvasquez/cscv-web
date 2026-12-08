'use client';

import { KeyboardEvent, ReactNode, useId, useRef, useState } from "react";
import style from "./style.module.css";

interface MiniTab {
  id: string;
  label: string;
}

interface MiniTabsProps {
  tabs: MiniTab[];
  panels: Record<string, ReactNode>;
  label: string;
}

export const MiniTabs = ({ tabs, panels, label }: MiniTabsProps) => {
  const [active, setActive] = useState(tabs[0].id);
  const baseId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    setActive(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div className={style.mini_root}>
      <div className={style.mini_list} role="tablist" aria-label={label}>
        {tabs.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={node => { tabRefs.current[tab.id] = node; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={isActive ? style.mini_tab_active : style.mini_tab}
              onClick={() => setActive(tab.id)}
              onKeyDown={event => onKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map(tab => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== active}
          className={style.mini_panel}
        >
          {panels[tab.id]}
        </div>
      ))}
    </div>
  );
};
