import { heroFont } from '@/config/font.plugin';
import { EscuelaHero } from '@/components/escuela/hero/Hero';
import { EscuelaCall } from '@/components/escuela/call/Call';
import { EscuelaPurpose } from '@/components/escuela/purpose/Purpose';
import { EscuelaDimensions } from '@/components/escuela/dimensions/Dimensions';
import { EscuelaProgram } from '@/components/escuela/program/Program';
import { EscuelaMethodology } from '@/components/escuela/methodology/Methodology';
import { EscuelaQuotes } from '@/components/escuela/quotes/Quotes';
import { EscuelaMission } from '@/components/escuela/mission/Mission';
import { EscuelaVideo } from '@/components/escuela/video/Video';
import { EscuelaContact } from '@/components/escuela/contact/Contact';
import { ESCUELA_QUOTES } from '@/constants/escuela';
import style from './style.module.css';

const EscuelaDeEvangelizacion = () => {
  return (
    <main className={`${heroFont.className} ${style.escuela_page}`}>
      <EscuelaHero/>
      <EscuelaCall/>
      <EscuelaPurpose/>
      <EscuelaDimensions/>
      <EscuelaProgram/>
      <EscuelaMethodology/>
      <EscuelaQuotes quotes={ESCUELA_QUOTES}/>
      <EscuelaMission/>
      <EscuelaVideo/>
      <EscuelaContact/>
    </main>
  );
};

export default EscuelaDeEvangelizacion;
