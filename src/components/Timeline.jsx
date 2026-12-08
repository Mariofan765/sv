import '../App.css';

const events = [
  { date: '2018', title: 'Знакомство', text: 'Мы познакомились в школе' },
  { date: '5 февраля 2025', title: 'Начало отношений', text: 'День, с которого началась наша общая история' },
  { date: '1 января 2026', title: 'Предложение', text: 'Мы сказали друг другу главное «да»' },
  { date: '31 июля 2027', title: 'Наша свадьба', text: 'День, который мы разделим с вами' },
];

const photos = [
  { src: '/photos/photo_1.jpg', alt: 'Алексей и Анна вместе' },
  { src: '/photos/photo_2.jpg', alt: 'Алексей и Анна на студийной фотосессии' },
  { src: '/photos/photo_3.jpg', alt: 'Портрет Алексея и Анны' },
];

function Timeline() {
  return (
    <section className="section story-section">
      <p className="eyebrow">Немного о нас</p>
      <h2>Наша история</h2>
      <p className="lead compact" style={{ margin: '0 auto' }}>
        Наша история уже началась. Будем счастливы разделить с вами её самый важный день.
      </p>

      <div className="love-story" aria-label="История Алексея и Анны">
        {events.map((event, index) => (
          <article key={index}>
            <time>{event.date}</time>
            <span className="story-dot" aria-hidden="true"></span>
            <h3>{event.title}</h3>
            <p>{event.text}</p>
          </article>
        ))}
      </div>

      <div className="photo-album" aria-label="Фотографии Алексея и Анны">
        {photos.map((photo, index) => (
          <figure className="photo-card" key={index}>
            <img src={photo.src} alt={photo.alt} />
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Timeline;