import { heroFont } from '@/config/font.plugin';
import { RenacerHero } from '@/components/renacer/hero/Hero';
import style from './style.module.css';

const RetirosRenacer = () => {
  return (
    <main className={`${heroFont.className} ${style.renacer_page}`}>
      <RenacerHero/>
    </main>
  );
};

export default RetirosRenacer;
