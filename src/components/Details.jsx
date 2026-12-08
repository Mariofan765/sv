import '../App.css';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function Details({ countdown }) {
  // Июль 2027: 1 июля — четверг (startDay = 4, т.к. Пн=1)
  const startOffset = 3; // пустых ячеек до 1 числа
  const daysInMonth = 31;

  const schedule = [
    { time: '13:30', title: 'Сбор у автобуса', text: 'Памятник Славы. Отправление в 14:00' },
    { time: '15:30', title: 'Сбор гостей', text: 'Знакомимся, обнимаемся и готовимся к церемонии' },
    { time: '16:10', title: 'Начало церемонии', text: 'Самый важный момент этого дня' },
  ];

  return (
    <section id="details" className="section details-section">
      <p className="eyebrow">Когда и где</p>
      <h2>Детали нашего дня</h2>

      <div className="wedding-date-panel">
        <div className="wedding-calendar" aria-label="Календарь на июль 2027 года">
          <div className="calendar-heading">
            <span>Июль</span>
            <strong>2027</strong>
          </div>
          <div className="calendar-grid calendar-weekdays" aria-hidden="true">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="calendar-grid calendar-days">
            {Array.from({ length: startOffset }).map((_, index) => (
              <span className="empty-day" key={`empty-${index}`}></span>
            ))}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const isWeddingDay = day === 31;
              return (
                <span key={day} className={isWeddingDay ? 'wedding-day' : ''}>
                  {day}
                </span>
              );
            })}
          </div>
        </div>

        <div className="countdown-wrap">
          <p>До нашей свадьбы осталось</p>
          <div className="countdown" aria-label="Обратный отсчёт до свадьбы">
            <div className="countdown-item">
              <strong>{countdown.days}</strong>
              <span>дней</span>
            </div>
            <span className="countdown-separator">·</span>
            <div className="countdown-item">
              <strong>{countdown.hours}</strong>
              <span>часов</span>
            </div>
            <span className="countdown-separator">·</span>
            <div className="countdown-item">
              <strong>{countdown.minutes}</strong>
              <span>минут</span>
            </div>
            <span className="countdown-separator">·</span>
            <div className="countdown-item">
              <strong>{countdown.seconds}</strong>
              <span>секунд</span>
            </div>
          </div>
          <p className="wedding-date-note">31 июля 2027 · суббота · 16:10</p>
        </div>
      </div>

      <div className="calendar-buttons" aria-label="Добавить свадьбу в календарь">
        <a
          className="btn"
          href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Свадьба Алексея и Анны&dates=20270731T123000Z/20270731T200000Z&details=Сбор гостей в 15:30. Начало церемонии в 16:10.&location=Ресторан «Тулинов Дом», Рамонь, Советская улица, 1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Calendar
        </a>
        <a className="btn btn-outline" href="/api/calendar">
          Apple / другой календарь
        </a>
      </div>
      <p className="calendar-hint">Выберите подходящий календарь и подтвердите сохранение события.</p>

      <div className="timeline">
        {schedule.map((event, index) => (
          <article key={index}>
            <span className="icon-seal" aria-hidden="true">✦</span>
            <p className="time">{event.time}</p>
            <h3>{event.title}</h3>
            <p>{event.text}</p>
          </article>
        ))}
      </div>

      <div className="venue-card">
        <div className="venue-kicker">❧ Место проведения</div>
        <h3>Ресторан «Тулинов Дом»</h3>
        <p>Рамонь, Советская улица, 1</p>
        <a
          className="text-link"
          href="https://yandex.ru/maps/?text=Ресторан Тулинов Дом, Рамонь, Советская улица, 1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Открыть на карте →
        </a>
      </div>

      <div className="return-transfer-card">
        <div className="transfer-copy">
          <p className="eyebrow">Обратный трансфер</p>
          <h3>Автобус отправится в 23:30</h3>
          <p>От ресторана «Тулинов Дом» до Памятника Славы в Воронеже.</p>
          <div className="map-links">
            <a className="btn" href="https://yandex.ru/maps/?text=Ресторан Тулинов Дом, Рамонь, Советская улица, 1" target="_blank" rel="noopener noreferrer">
              Ресторан на карте
            </a>
            <a className="btn btn-outline" href="https://yandex.ru/maps/?text=Памятник Славы, Воронеж" target="_blank" rel="noopener noreferrer">
              Памятник Славы
            </a>
            <a className="btn btn-outline" href="https://yandex.ru/maps/?rtext=Рамонь, Советская улица, 1~Воронеж, Памятник Славы&rtt=auto" target="_blank" rel="noopener noreferrer">
              Построить маршрут
            </a>
          </div>
        </div>

        <div className="route-map" aria-label="Схема маршрута обратного автобуса">
          <div className="route-point route-start">
            <span aria-hidden="true">⌂</span>
            <div>
              <b>23:30</b>
              <small>«Тулинов Дом»</small>
            </div>
          </div>
          <div className="route-line" aria-hidden="true"></div>
          <div className="route-point route-end">
            <span aria-hidden="true">★</span>
            <div>
              <b>Воронеж</b>
              <small>Памятник Славы</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Details;