import { useState, useEffect, useRef } from 'react';
import './index.css';
import './App.css';
import HeroCard from './components/HeroCard';
import Intro from './components/Intro';
import Timeline from './components/Timeline';
import Details from './components/Details';
import DressCode from './components/DressCode';
import Gift from './components/Gift';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

// Порядок блоков для кнопок «Дальше»/«Назад»: все секции по очереди.
// Анкета (RSVP) идёт последней: у неё есть «Назад», но нет «Дальше».
const SECTIONS = [HeroCard, Intro, Timeline, Details, DressCode, Gift, RSVP];

// Панель на весь экран: если контент не помещается — внутри появляется скролл,
// а кнопка «Дальше» скрыта, пока пользователь не прокрутит контент до конца.
// Кнопка «Назад» показывается на всех панелях, кроме первой.
function ScrollablePanel({ index, isLast, children }) {
  const contentRef = useRef(null);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return undefined;
    // Панель «прокручиваемая», только если контент реально не помещается
    const scrollable = el.scrollHeight > el.clientHeight + 4;
    setAtBottom(!scrollable || el.scrollTop + el.clientHeight >= el.scrollHeight - 4);

    const handleScroll = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) setAtBottom(true);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [index]);

  const goToNext = () => {
    const panels = document.querySelectorAll('[data-site-section]');
    panels[index + 1]?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  const goToPrev = () => {
    const panels = document.querySelectorAll('[data-site-section]');
    panels[index - 1]?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  const showPrev = index > 0;
  const showNext = atBottom && !isLast;

  return (
    <div className="site-panel" data-site-section>
      <div ref={contentRef} className={`panel-content${index === 0 ? ' panel-hero' : ''}`}>
        {children}
      </div>
      {(showPrev || showNext) && (
        <div className="panel-nav">
          {showPrev && (
            <button type="button" className="btn prev-btn" onClick={goToPrev}>
              Назад ↑
            </button>
          )}
          {showNext && (
            <button type="button" className="btn next-btn" onClick={goToNext}>
              Дальше ↓
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function App() {

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date('2027-07-31T16:10:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <main className="paper-main">
        {SECTIONS.map((Section, index) => (
          <ScrollablePanel key={Section.name} index={index} isLast={index === SECTIONS.length - 1}>
            {Section === Details ? <Details countdown={countdown} /> : <Section />}
          </ScrollablePanel>
        ))}
        <Footer />
      </main>
    </div>
  );
}

export default App;
