import { PAREJAS_SCHEDULE } from "@/constants/parejas";
import style from "./style.module.css";

export const ParejasEvening = () => {
  return (
    <section className={style.evening_section}>
      <div className={style.evening_container}>
        <div className={style.evening_copy}>
          <span className={style.evening_eyebrow}>Una noche al mes</span>
          <h2 className={style.evening_title}>Así vivimos el encuentro.</h2>

          <div className={style.evening_badge}>
            <svg width="40" height="24" viewBox="0 0 46 26" fill="none" aria-hidden="true">
              <circle cx="16" cy="13" r="11" stroke="#c8161d" strokeWidth="2.6"/>
              <circle cx="30" cy="13" r="11" stroke="#c8161d" strokeWidth="2.6"/>
            </svg>
            <span>Abierto a esposos y parejas</span>
          </div>
        </div>

        <ol className={style.evening_list}>
          {PAREJAS_SCHEDULE.map(item => (
            <li key={item.time} className={style.evening_row}>
              <span className={style.evening_time}>{item.time}</span>
              <div className={style.evening_info}>
                <strong className={style.evening_row_title}>{item.title}</strong>
                <span className={style.evening_row_detail}>{item.detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
