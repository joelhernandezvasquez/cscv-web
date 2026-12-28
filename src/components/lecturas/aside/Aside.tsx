import Link from "next/link";
import { LECTIO_DIVINA_STEPS } from "@/constants/lecturas";
import { menuOraciones } from "@/constants/menuOraciones";
import style from "./style.module.css";

const urlOf = (id: string): string => menuOraciones.find((entry) => entry.id === id)?.link ?? "";

const INTERNAL_LINKS = [
  { label: "Consagración", href: "/oracion/consagracion" },
  { label: "Liturgia de las horas", href: urlOf("liturgias-003") },
];

const MORE_LINKS = [
  { label: "Santo Rosario", href: urlOf("rosario-004") },
  { label: "Oración por los enfermos", href: urlOf("enfermos-005") },
];

export const LecturasAside = () => {
  return (
    <>
      <div className={style.lectio}>
        <span className={style.lectio_kicker}>Lectio Divina</span>
        <h3 className={style.lectio_title}>Ora con la Palabra en cuatro pasos</h3>
        <ol className={style.lectio_list}>
          {LECTIO_DIVINA_STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}:</strong> {step.question}
            </li>
          ))}
        </ol>
      </div>

      <div className={style.more}>
        <h3 className={style.more_title}>Más en Oración</h3>
        <div className={style.more_list}>
          {INTERNAL_LINKS.map((link) => (
            <Link key={link.label} className={style.more_link} href={link.href}>
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
          {MORE_LINKS.map((link) => (
            <a
              key={link.label}
              className={style.more_link}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>

      <p className={style.credits}>
        Lecturas según el calendario litúrgico de la Iglesia Católica. Textos bíblicos: Libro del Pueblo de Dios, vía{" "}
        <a href="https://evangeliodeldia.org" target="_blank" rel="noopener noreferrer">Evangelizo</a>.
        Comentario del Papa:{" "}
        <a href="https://www.vaticannews.va/es/evangelio-de-hoy.html" target="_blank" rel="noopener noreferrer">Vatican News</a>.
      </p>
    </>
  );
};
