/* eslint-disable @next/next/no-img-element */
import style from "./style.module.css";

export const EscuelaVideo = () => {
  return (
    <section className={style.video_section}>
      <p className={style.video_eyebrow}>Vive la Escuela</p>
      <h2 className={style.video_title}>Video</h2>

      <div className={style.video_panel}>
        <img
          className={style.video_image}
          src="/images/escuela/emaus.jpg"
          alt=""
          loading="lazy"
        />
        <div className={style.video_content}>
          <span className={style.video_play} aria-hidden="true">▶</span>
          <p className={style.video_name}>Video de la Escuela</p>
          <p className={style.video_soon}>Próximamente</p>
        </div>
      </div>
    </section>
  );
};
