import { heroFont } from '@/config/font.plugin';
import { ParejasHero } from '@/components/parejas/hero/Hero';
import { ParejasCall } from '@/components/parejas/call/Call';
import { ParejasPaths } from '@/components/parejas/paths/Paths';
import { ParejasEvening } from '@/components/parejas/evening/Evening';
import { EventList } from '@/components/ui/events-list/EventList';
import { ParejasContact } from '@/components/parejas/contact/Contact';
import style from './style.module.css';

const Parejas = () => {
  return (
    <main className={`${heroFont.className} ${style.parejas_page}`}>
      <ParejasHero/>
      <ParejasCall/>
      <ParejasPaths/>
      <ParejasEvening/>
      <EventList/>
      <ParejasContact/>
    </main>
  );
};

export default Parejas;
