import { CONSAGRACION_DAYS } from "@/constants/consagracion";
import { DayOfferings } from "../day-offerings/DayOfferings";
import style from "./style.module.css";

export const ConsagracionWeekly = () => {
  return (
    <section id="semana" className={style.weekly_section}>
      <div className={style.weekly_inner}>
        <DayOfferings
          days={CONSAGRACION_DAYS}
          heading={
            <>
              <p className={style.weekly_kicker}>Devoción semanal</p>
              <h2 className={style.weekly_title}>Un ofrecimiento para cada día</h2>
            </>
          }
          intro="Cada día de la semana dedicamos nuestro culto al Corazón de Jesús con una intención distinta."
        />
      </div>
    </section>
  );
};
