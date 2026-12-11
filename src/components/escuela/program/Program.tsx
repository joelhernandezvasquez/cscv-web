import { ESCUELA_COURSE_DESC, ESCUELA_LEVELS } from "@/constants/escuela";
import { EscuelaLibrary } from "./library/Library";
import style from "./style.module.css";

export const EscuelaProgram = () => {
  return (
    <section id="programa" className={style.program_section}>
      <div className={style.program_container}>
        <div className={style.program_header}>
          <p className={style.program_eyebrow}>Programa de formación</p>
          <h2 className={style.program_title}>Tres bloques, un camino</h2>
          <p className={style.program_intro}>
            De un encuentro personal con Jesús resucitado, a ser capacitado como discípulo, a ser enviado como apóstol.
          </p>
        </div>

        <EscuelaLibrary levels={ESCUELA_LEVELS} courseDesc={ESCUELA_COURSE_DESC}/>
      </div>
    </section>
  );
};
