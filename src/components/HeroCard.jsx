import '../App.css';

function HeroCard() {
  return (
    <section id="top" className="hero">
      <div className="hero-card">
        <p className="eyebrow">Приглашение на свадьбу</p>
        <h1>
          <span>Алексей</span>
          <i>&amp;</i>
          <span>Анна</span>
        </h1>
        <div className="hero-flourish">❧</div>
        <p className="hero-date">31 · 07 · 2027</p>
        <p className="hero-day">Суббота</p>
        <a className="btn" href="#rsvp">Подтвердить присутствие</a>
      </div>
      <p className="scroll-note">Листайте вниз</p>
    </section>
  );
}

export default HeroCard;