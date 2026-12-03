import { heroFont } from '@/config/font.plugin';
import { FundadoresHero } from '@/components/fundadores/hero/Hero';
import { FundadoresTabs } from '@/components/fundadores/tabs/Tabs';
import { FundadoresEvaristo } from '@/components/fundadores/evaristo/Evaristo';
import { FundadoresMaria } from '@/components/fundadores/maria/Maria';
import { FundadoresTardif } from '@/components/fundadores/tardif/Tardif';
import style from './style.module.css';

const Fundadores = () => {
  return (
    <main className={`${heroFont.className} ${style.fundadores_page}`}>
      <FundadoresHero/>
      <FundadoresTabs
        panels={{
          tardif: <FundadoresTardif/>,
          evaristo: <FundadoresEvaristo/>,
          maria: <FundadoresMaria/>,
        }}
      />
    </main>
  );
};

export default Fundadores;
