import { ESCUELA_MISSION } from "@/constants/escuela";
import style from "./style.module.css";

export const EscuelaMission = () => {
  return (
    <section className={style.mission_section}>
      <div className={style.mission_container}>
        <p className={style.mission_eyebrow}>Nuestra misión</p>
        <h2 className={style.mission_title}>Formar nuevos evangelizadores para la Nueva Evangelización</h2>

        <ol className={style.mission_grid}>
          {ESCUELA_MISSION.map(item => (
            <li key={item.letter} className={style.mission_card}>
              <span className={style.mission_letter}>{item.letter}</span>
              <span className={style.mission_text}>{item.text}</span>
            </li>
          ))}
        </ol>

        <p className={style.mission_note}>
          No pretendemos formar maestros en teología o capacitar personas para todos los distintos ministerios. Tampoco es universidad Pontificia ni Instituto Bíblico.
        </p>
      </div>
    </section>
  );
};
