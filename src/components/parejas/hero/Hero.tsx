/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import style from "./style.module.css";

export const ParejasHero = () => {
  return (
    <section className={style.hero_section}>
      <div className={style.hero_rings} aria-hidden="true">
        <svg width="760" height="460" viewBox="0 0 760 460" fill="none">
          <circle cx="270" cy="230" r="200" stroke="#e3d8cb" strokeWidth="2"/>
          <circle cx="490" cy="230" r="200" stroke="#e3d8cb" strokeWidth="2"/>
        </svg>
      </div>

      <div className={style.hero_copy}>
        <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">·</span>
          <span>Ministerios</span>
          <span aria-hidden="true">·</span>
          <span className={style.hero_crumb_current} aria-current="page">Parejas</span>
        </nav>

        <div className={style.hero_kicker}>
          <svg width="46" height="26" viewBox="0 0 46 26" fill="none" aria-hidden="true">
            <circle cx="16" cy="13" r="11" stroke="#c8161d" strokeWidth="2.6"/>
            <circle cx="30" cy="13" r="11" stroke="#c8161d" strokeWidth="2.6"/>
          </svg>
          Ministerio de parejas
        </div>

        <h1 className={style.hero_title}>
          Dos corazones,<br/>un mismo <span className={style.hero_title_accent}>camino.</span>
        </h1>
        <p className={style.hero_text}>
          Un encuentro mensual de oración y un retiro de fin de semana para que esposos y parejas construyan, con Dios, una relación sana y fortalecida con su amor misericordioso.
        </p>

        <div className={style.hero_actions}>
          <a className={style.hero_primary} href="#caminos">Únanse a nosotros →</a>
          <a className={style.hero_secondary} href="#contacto">Hablar con alguien</a>
        </div>
      </div>

      <div className={style.hero_photo_wrap}>
        <img
          className={style.hero_photo}
          src="/images/parejas/hero.jpg"
          alt="Parejas del ministerio reunidas frente al crucifijo"
          loading="eager"
        />
        <div className={style.hero_chip}>
          <span className={style.hero_chip_text}>
            Cada <strong>tercer sábado</strong> del mes
          </span>
          <span className={style.hero_chip_time}>7:30 – 10:00 pm</span>
        </div>
      </div>
    </section>
  );
};
