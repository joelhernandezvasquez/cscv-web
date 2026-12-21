import { heroFont } from '@/config/font.plugin';
import { ConsagracionHero } from '@/components/consagracion/hero/Hero';
import { ConsagracionWeekly } from '@/components/consagracion/weekly/Weekly';
import { ConsagracionAcuerdate } from '@/components/consagracion/acuerdate/Acuerdate';
import style from './style.module.css';

const Consagracion = () => {
  return (
    <main className={`${heroFont.className} ${style.consagracion_page}`}>
      <ConsagracionHero/>
      <ConsagracionWeekly/>
      <ConsagracionAcuerdate/>
    </main>
  );
};

export default Consagracion;
