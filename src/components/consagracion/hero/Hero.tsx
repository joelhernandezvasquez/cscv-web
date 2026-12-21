/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import style from "./style.module.css";

export const ConsagracionHero = () => {
  return (
    <section id="consagracion" className={style.hero_section}>
      <div className={style.hero_inner}>
        <figure className={style.hero_figure}>
          <div className={style.hero_frame}>
            <img
              className={style.hero_image}
              src="/images/consagracion/sagrado-corazon.jpg"
              alt="Imagen del Sagrado Corazón de Jesús"
              loading="eager"
            />
          </div>
          <figcaption className={style.hero_caption}>
            Sagrado Corazón de Jesús, en vos confío
          </figcaption>
        </figure>

        <div className={style.hero_copy}>
          <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span>Oración</span>
            <span aria-hidden="true">/</span>
            <span className={style.hero_crumb_current} aria-current="page">Consagración</span>
          </nav>

          <p className={style.hero_kicker}>Oración · Consagración</p>
          <h1 className={style.hero_title}>Consagración al Sagrado Corazón de Jesús</h1>
          <p className={style.hero_subtitle}>
            ¡Amado sea en todas partes el Sagrado Corazón de Jesús!
          </p>

          <div className={style.hero_actions}>
            <a className={style.hero_primary} href="#semana">Ofrecimiento de hoy</a>
            <a className={style.hero_secondary} href="#acuerdate">Acuérdate</a>
          </div>

          <article className={style.hero_card}>
            <p className={style.hero_card_label}>Acto de consagración</p>
            <p className={style.hero_prayer}>
              Te saludamos, Corazón admirable de Jesús,<br/> te alabamos, te bendecimos, te glorificamos.<br/> Te damos gracias, te ofrecemos nuestro corazón,<br/> te lo entregamos y consagramos.<br/> Recíbelo y poséelo entero;<br/> purifícalo, ilumínalo y santifícalo,<br/> a fin de que vivas y reines en él perpetuamente.
            </p>
            <p className={style.hero_amen}>Amén</p>
          </article>
        </div>
      </div>
    </section>
  );
};
