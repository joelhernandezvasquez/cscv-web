import style from "./style.module.css";

export const YouthIntro = () => {
  return (
    <section className={style.intro_section}>
      <div className={style.intro_inner}>
        <h2 className={style.intro_title}>Two groups, one mission</h2>
        <p className={style.intro_text}>
          Our program is made up of two ministries: one for teens and one for young adults. Chosen has served young adults since 2010, and Young Flock launched in 2026 to give teens a space of their own. Both share the same heart: forming real friendships and a lived, personal faith in Christ, in a space where you&apos;re known and welcomed as you are.
        </p>
      </div>
    </section>
  );
};
