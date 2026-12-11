import { ESCUELA_DIMENSIONS } from "@/constants/escuela";
import style from "./style.module.css";

export const EscuelaDimensions = () => {
  return (
    <section className={style.dim_section}>
      <div className={style.dim_container}>
        <div className={style.dim_header}>
          <div>
            <p className={style.dim_eyebrow}>Triple dimensión</p>
            <h2 className={style.dim_title}>Los cursos tienen una triple dimensión</h2>
          </div>
          <p className={style.dim_hint}>Toca cada dimensión para conocer más.</p>
        </div>

        <div className={style.dim_grid}>
          {ESCUELA_DIMENSIONS.map((dimension, index) => (
            <details key={dimension.number} className={style.dim_card} open={index === 0}>
              <summary className={style.dim_summary}>
                <span className={style.dim_top}>
                  <span className={style.dim_number}>{dimension.number}</span>
                  <span className={style.dim_icon} aria-hidden="true">+</span>
                </span>
                <h3 className={style.dim_card_title}>{dimension.title}</h3>
                <span className={style.dim_subtitle}>{dimension.subtitle}</span>
              </summary>

              <div className={style.dim_points}>
                {dimension.points.map(point => (
                  <p key={point}>{point}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
