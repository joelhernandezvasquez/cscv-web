import { ReactNode } from "react";
import style from "./style.module.css";

interface StoryItemProps {
  number: string;
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export const StoryItem = ({ number, title, defaultOpen = false, children }: StoryItemProps) => {
  return (
    <details className={style.story_item} open={defaultOpen}>
      <summary className={style.story_summary}>
        <span className={style.story_heading}>
          <span className={style.story_number}>{number}</span>
          <span className={style.story_title}>{title}</span>
        </span>
        <span className={style.story_sign} aria-hidden="true" />
      </summary>
      <div className={style.story_body}>{children}</div>
    </details>
  );
};
