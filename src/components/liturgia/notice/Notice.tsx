import style from "./style.module.css";

interface Props {
  status: "unpublished" | "error";
}

const MESSAGES: Record<Props["status"], string> = {
  unpublished:
    "Los textos propios de este día todavía no están publicados. Mientras tanto, puedes rezar las partes que no cambian.",
  error: "No pudimos cargar los textos de este día. Mientras tanto, puedes rezar las partes que no cambian.",
};

export const LiturgiaNotice = ({ status }: Props) => {
  return (
    <div className={style.notice} role="status">
      <p className={style.notice_text}>{MESSAGES[status]}</p>
      <a className={style.notice_link} href="https://liturgiadelashoras.github.io/" target="_blank" rel="noopener noreferrer">
        Ir a liturgiadelashoras.github.io <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
};
