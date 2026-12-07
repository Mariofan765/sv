import '../App.css';

function Intro() {
  return (
    <section className="section invitation-note">
      <div className="section-ornament">✦</div>
      <h2 className="personal-greeting">Дорогие родные и друзья!</h2>
      <p className="lead compact" style={{ margin: '0 auto' }}>
        Совсем скоро наступит день, который мы хотим разделить с самыми близкими. Будем счастливы видеть вас рядом и вместе открыть новую главу нашей истории.
      </p>
      <div className="warm-message">
        <strong>Мы очень рады видеть каждого из вас!</strong>{' '}
        Вы — важная часть нашей жизни, и нам особенно ценно, что в этот день вы будете рядом. Спасибо, что разделите с нами улыбки, волнение и начало нашей семейной истории.
      </div>
      <p className="signature">С любовью, Алексей и Анна</p>
    </section>
  );
}

export default Intro;