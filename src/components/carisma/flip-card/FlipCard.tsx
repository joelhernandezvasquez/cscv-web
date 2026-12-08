'use client';

import { useState } from "react";
import style from "./style.module.css";

interface FlipCardProps {
  front: string;
  back: string;
}

export const FlipCard = ({ front, back }: FlipCardProps) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      className={flipped ? style.flip_card_back : style.flip_card}
      onClick={() => setFlipped(value => !value)}
    >
      <span hidden={flipped}>
        <span className={style.flip_kicker}>EL ESPÍRITU SANTO…</span>
        <span className={style.flip_text}>{front}</span>
        <span className={style.flip_hint}>Revelar →</span>
      </span>
      <span hidden={!flipped}>
        <span className={style.flip_kicker}>EL ESPÍRITU SANTO</span>
        <span className={style.flip_text}>{back}</span>
        <span className={style.flip_hint}>↺ ver de nuevo</span>
      </span>
    </button>
  );
};
