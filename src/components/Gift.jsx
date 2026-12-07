import '../App.css';

function Gift() {
  return (
    <section className="section wishes-section">
      <div className="wish-card">
        <span className="icon-seal large" aria-hidden="true">❧</span>
        <p className="eyebrow" style={{ marginTop: 18 }}>Пожелание</p>
        <h2>Вместо цветов</h2>
        <p>
          Будем рады, если вместо букета цветов вы подарите нам бутылочку вина — мы с теплом вспомним наш праздник, открывая её после свадьбы.
        </p>
      </div>
    </section>
  );
}

export default Gift;