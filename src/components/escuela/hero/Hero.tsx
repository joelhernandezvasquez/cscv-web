/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ESCUELA_LEVELS, ESCUELA_TOTAL_COURSES } from "@/constants/escuela";
import style from "./style.module.css";

const FACTS = [
  { value: String(ESCUELA_LEVELS.length), label: 'bloques de formación' },
  { value: String(ESCUELA_TOTAL_COURSES), label: 'cursos en el programa' },
  { value: 'Mensual', label: '207 Hendrix St, Brooklyn' },
];

export const EscuelaHero = () => {
  return (
    <section className={style.hero_section}>
      <img
        className={style.hero_image}
        src="/images/escuela/hero.jpg"
        alt="Escuela de Evangelización"
      />
      <div className={style.hero_overlay} aria-hidden="true"/>

      <div className={style.hero_container}>
        <nav className={style.hero_crumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">·</span>
          <span>Ministerios</span>
          <span aria-hidden="true">·</span>
          <span className={style.hero_crumb_current} aria-current="page">Escuela de Evangelización</span>
        </nav>

        <h1 className={style.hero_title}>Escuela de Evangelización</h1>
        <p className={style.hero_subtitle}>Padre Emiliano Tardif</p>
        <p className={style.hero_text}>
          Un programa integral que forma evangelizadores con metodología activa participativa.
        </p>

        <div className={style.hero_actions}>
          <a className={style.hero_primary} href="#programa">Ver los cursos</a>
          <Link className={style.hero_secondary} href="/#event-list">Próximos eventos</Link>
        </div>

        <ul className={style.hero_facts}>
          {FACTS.map(fact => (
            <li key={fact.label} className={style.hero_fact}>
              <span className={style.hero_fact_value}>{fact.value}</span>
              <span className={style.hero_fact_label}>{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
