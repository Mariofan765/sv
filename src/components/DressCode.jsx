import '../App.css';

const colorPalette = [
  { name: 'Чёрный', color: '#20211f' },
  { name: 'Бежевый', color: '#e8dcc2' },
  { name: 'Песочный', color: '#d9c3a3' },
  { name: 'Кофейный', color: '#6f4f3a' },
  { name: 'Шоколадный', color: '#4b3327' },
  { name: 'Серый', color: '#8d8d89' },
  { name: 'Графитовый', color: '#3a3f44' },
  { name: 'Пыльно-розовый', color: '#c9a6a0' },
  { name: 'Лавандовый', color: '#b9aecf' },
  { name: 'Шалфейный', color: '#9aa88f' },
  { name: 'Оливковый', color: '#7d7c55' },
  { name: 'Изумрудный', color: '#2e5c49' },
  { name: 'Винный', color: '#6d3038' },
  { name: 'Тёмно-синий', color: '#2b3a55' },
];

function DressCode() {
  return (
    <section id="dress-code" className="section dress-section">
      <p className="eyebrow">Для вашего образа</p>
      <h2>Дресс-код</h2>
      <p className="lead compact" style={{ margin: '0 auto' }}>
        Будем рады образам в спокойных, приглушённых оттенках. Выбирайте цвет, в котором вам комфортно. Просим по возможности избегать неоновых и слишком ярких цветов и рисунков. Полностью белые и молочные образы оставим для невесты 🤍
      </p>

      <h3 className="palette-title">Вот варианты цветов для вас</h3>
      <div className="palette" aria-label="Рекомендуемая палитра">
        {colorPalette.map((color) => (
          <div className="swatch-wrap" key={color.name}>
            <span className="swatch" style={{ backgroundColor: color.color }}></span>
            <small>{color.name}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DressCode;