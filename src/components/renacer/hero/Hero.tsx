/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { RENACER_FACTS } from "@/constants/renacer";
import style from "./style.module.css";

export const RenacerHero = () => {
  return (
    <section className={style.hero_section}>
      <div className={style.hero_container}>
        <div className={style.hero_copy}>
          <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">·</span>
            <span>Ministerios</span>
            <span aria-hidden="true">·</span>
            <span className={style.hero_crumb_current} aria-current="page">Retiros Renacer</span>
          </nav>

          <div className={style.hero_kicker}>
            <span className={style.hero_kicker_dot} aria-hidden="true"/>
            Retiro de sanación interior
          </div>

          <h1 className={style.hero_title}>
            Retiros <span className={style.hero_title_accent}>Renacer</span>
          </h1>
          <p className={style.hero_text}>
            Retiros de Sanación para Hombres y Mujeres “Renacer 1 y 2”. Una experiencia inolvidable destinada a redescubrir la alegría en medio de las pruebas.
          </p>

          <div className={style.hero_actions}>
            <a className={style.hero_primary} href="#event-list">Próximo retiro →</a>
            <a className={style.hero_secondary} href="#renacer">¿Qué es el Renacer?</a>
          </div>

          <ul className={style.hero_facts}>
            {RENACER_FACTS.map(fact => (
              <li key={fact.label} className={style.hero_fact}>
                <span className={style.hero_fact_value}>{fact.value}</span>
                <span className={style.hero_fact_label}>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={style.hero_photos}>
          <img
            className={style.hero_photo_main}
            src="/images/renacer/mujeres-1.jpg"
            alt="Renacer de Mujeres"
          />
          <img
            className={style.hero_photo_inset}
            src="/images/renacer/hombres-2.jpg"
            alt="Renacer de Hombres"
          />
          <div className={style.hero_badge}>Un encuentro contigo y con Dios</div>
        </div>
      </div>
    </section>
  );
};
