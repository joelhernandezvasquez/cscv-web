import style from "./style.module.css";

export const YouthWelcome = () => {
  return (
    <section className={style.welcome_section}>
      <p className={style.welcome_text}>
        All are welcome.
        <span className={style.welcome_accent}>Todos son bienvenidos.</span>
      </p>
    </section>
  );
};
