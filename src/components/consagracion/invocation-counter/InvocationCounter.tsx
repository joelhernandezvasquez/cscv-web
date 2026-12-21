'use client';

import { useState } from "react";
import style from "./style.module.css";

const TOTAL = 3;

export const InvocationCounter = () => {
  const [count, setCount] = useState(0);

  const label = count >= TOTAL ? "Amén · Rezar de nuevo" : `Ruega por nosotros (${count + 1} de ${TOTAL})`;

  return (
    <div className={style.counter}>
      <div className={style.beads} aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, index) => (
          <span
            key={index}
            className={`${style.bead} ${index < count ? style.bead_filled : ""}`}
          />
        ))}
      </div>
      <button
        type="button"
        className={style.button}
        onClick={() => setCount((c) => (c >= TOTAL ? 0 : c + 1))}
      >
        {label}
      </button>
      <p className={style.sr_only} aria-live="polite">
        {count === 0 ? "" : `${count} de ${TOTAL}. ${label}`}
      </p>
    </div>
  );
};
