import { useState, useEffect } from 'react';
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

// Каждый блок — отдельная страница со своим URL (pathname).
const PAGES = [
  { path: '/', Component: HeroCard, hero: true },
  // Страница-приветствие: без надписи «Листайте вниз» на обложке и
  // с кнопкой «Дальше» прямо внутри карточки.
  { path: '/intro', Component: Intro, intro: true },
  { path: '/timeline', Component: Timeline },
  { path: '/details', Component: Details },
  { path: '/dress-code', Component: DressCode },
  //Gift — предпоследняя страница, ведёт на анкету /rsvp
  { path: '/gift', Component: Gift },
];

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

// Страница на весь экран с обычным скроллом окна.
function PageView({ page, nextPath, countdown, withFooter }) {
  const goToNext = () => {
    // Переход на следующую страницу через history API: работает кнопка «назад».
    window.history.pushState(null, '', nextPath);
    window.dispatchEvent(new Event('app:navigate'));
  };

  const { Component } = page;
  return (
    <div className="site-panel">
      <div className={`panel-content${page.hero ? ' panel-hero' : ''}${page.intro ? ' panel-intro' : ''}`}>
        {Component === Details ? <Details countdown={countdown} /> : <Component />}
      </div>
      {nextPath && (
        <button type="button" className="btn next-btn" onClick={goToNext}>
          Дальше ↓
        </button>
      )}
      {withFooter && <Footer />}
    </div>
  );
}

function App() {

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  // Текущая страница по pathname; обновляется на popstate и при pushState-переходах.
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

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

  // Роутинг по pathname: кнопки «назад/вперёд» (popstate) и собственные переходы.
  useEffect(() => {
    const onNavigate = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onNavigate);
    window.addEventListener('app:navigate', onNavigate);
    return () => {
      window.removeEventListener('popstate', onNavigate);
      window.removeEventListener('app:navigate', onNavigate);
    };
  }, []);

  // При смене страницы сбрасываем скролл окна наверх.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  const pageIndex = PAGES.findIndex((p) => p.path === path);
  // Неизвестный путь — показываем главную (SPA fallback).
  const page = pageIndex !== -1 ? PAGES[pageIndex] : PAGES[0];

  return (
    <div className="app">
      <main className="paper-main">
        {/* Анкета (/rsvp) — последняя страница: без кнопки «Дальше», с футером.
            На ней же показываем карточку контактов организатора (бывшая /contacts). */}
        {path === '/rsvp' ? (
          <PageView page={{ path, Component: RSVP }} nextPath={null} countdown={countdown} withFooter />
        ) : (
          // У последней страницы в списке (/gift) следующий шаг — анкета.
          <PageView page={page} nextPath={PAGES[pageIndex + 1]?.path ?? '/rsvp'} countdown={countdown} />
        )}
      </main>
    </div>
  );
}

export default App;
