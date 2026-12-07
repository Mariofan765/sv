# План реализации: «Средневековое возрождение»

## Проект
**Свадьба Анны и Алексея** — 31 июля 2027  
**Цель**: Превратить минималистичный лендинг в иммерсивный свадебный сайт в эстетике средневековой рукописи

---

## 📋 Обзор проекта

### Текущее состояние
- ✅ HeroCard активен (первый экран с именами и кнопкой)
- ❌ Intro, Timeline, Details, Gift, DressCode, RSVP, Contact, Footer — откомментированы
- ✅ Базовая стилистика средневековья уже реализована в `medieval-styles.css`
- ❌ Текстуры и декоративные элементы требуют доработки

### Задачи
1. Активировать все секции сайта
2. Обновить HeroCard для соответствия дизайн-гайду
3. Применить средневековые текстуры ко всем секциям
4. Добавить декоративные элементы (буквицы, рамки, орнаменты)
5. Настроить типографику согласно шрифтовой паре
6. Тестировать адаптивность

---

## 🎯 Этапы реализации

### Этап 1: Активация компонентов (2–3 часа)

#### Задача 1.1: Обновить App.jsx
**Файл**: `src/App.jsx`  
**Действие**: Раскомментировать все секции

```jsx
// Было:
{/* <Intro />
<Timeline />
<Details countdownDays={countdown.days} ... />
<Gift />
<DressCode />
<RSVP />
<Contact />
<Footer /> */}

// Станет:
<Intro />
<Timeline />
<Details countdownDays={countdown.days} countdownHours={countdown.hours} countdownMinutes={countdown.minutes} countdownSeconds={countdown.seconds} />
<Gift />
<DressCode />
<RSVP />
<Contact />
<Footer />
```

**Ожидаемый результат**: Все секции будут отображаться на странице

---

#### Задача 1.2: Обновить HeroCard.jsx
**Файл**: `src/components/HeroCard.jsx`  
**Действие**: Добавить декоративные элементы согласно дизайн-гайду

```jsx
// Добавить:
- Текстуру пергамента на фон
- Двойную рамку с золотым градиентом
- Буквицу в начале текста
- Декоративный разделитель внизу
```

**Ожидаемый результат**: HeroCard соответствует средневековой эстетике

---

### Этап 2: Применение текстур и рамок (3–4 часа)

#### Задача 2.1: Обновить medieval-styles.css
**Файл**: `src/medieval-styles.css`  
**Действие**: Улучшить существующие стили

```css
/* Добавить текстуру пергамента */
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    var(--texture-paper), /* уже есть */
    radial-gradient(circle at 20% 80%, rgba(139, 58, 58, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(74, 93, 35, 0.03) 0%, transparent 50%);
  z-index: -1;
  pointer-events: none;
}

/* Улучшить рамки */
.medieval-frame {
  position: relative;
  padding: 20px;
  border: var(--border-thick);
  background: var(--medieval-cream);
  box-shadow: 
    0 0 0 4px var(--medieval-gold-dark),
    0 10px 40px rgba(0, 0, 0, 0.15);
}

/* Добавить угловые завитки */
.hero::after {
  content: '❧';
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3rem;
  color: var(--medieval-gold);
}
```

**Ожидаемый результат**: Все секции имеют текстуру пергамента и декоративные рамки

---

#### Задача 2.2: Обновить Hero.css
**Файл**: `src/components/Hero.css`  
**Действие**: Добавить средневековые стили

```css
.hero {
  background: var(--medieval-cream);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--texture-paper);
  opacity: 0.9;
  pointer-events: none;
}

.hero h1 {
  font-family: var(--font-medieval);
  color: var(--medieval-brown);
  text-shadow: 2px 2px 4px rgba(185, 164, 92, 0.3);
}

.hero-button {
  background: var(--medieval-red);
  border: 3px solid var(--medieval-gold);
  color: var(--medieval-gold);
  font-family: var(--font-medieval);
  padding: 15px 40px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hero-button:hover {
  background: var(--medieval-red-dark);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 58, 58, 0.4);
}
```

**Ожидаемый результат**: Hero-секция соответствует средневековой эстетике

---

### Этап 3: Добавление декоративных элементов (4–5 часов)

#### Задача 3.1: Обновить Intro.css
**Файл**: `src/components/Intro.css`  
**Действие**: Добавить буквицы и рамки

```css
.intro-content {
  position: relative;
  padding: 40px;
  border: 3px solid var(--medieval-gold);
  background: var(--medieval-cream);
}

.intro-content::before {
  content: '';
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border: 2px solid var(--medieval-red);
  z-index: -1;
  opacity: 0.5;
}

.intro-content::after {
  content: '';
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  bottom: 8px;
  border: 1px solid var(--medieval-gold);
  z-index: -1;
}

.intro-title::first-letter {
  font-size: 4rem;
  float: left;
  line-height: 0.8;
  padding-right: 10px;
  padding-top: 5px;
  color: var(--medieval-gold);
  font-family: var(--font-medieval);
}
```

**Ожидаемый результат**: Intro-секция имеет буквицы и декоративные рамки

---

#### Задача 3.2: Обновить Timeline.css
**Файл**: `src/components/Timeline.css`  
**Действие**: Добавить орнаментальные маркеры

```css
.timeline-event {
  position: relative;
  padding-left: 30px;
  border-left: 3px solid var(--medieval-gold);
}

.timeline-event::before {
  content: '✦';
  position: absolute;
  left: -8px;
  top: 0;
  font-size: 1.5rem;
  color: var(--medieval-red);
}

.timeline-event h3 {
  font-family: var(--font-medieval);
  color: var(--medieval-brown);
}
```

**Ожидаемый результат**: Timeline имеет орнаментальные маркеры для каждого события

---

#### Задача 3.3: Обновить Details.css
**Файл**: `src/components/Details.css`  
**Действие**: Добавить декоративные элементы к карточкам

```css
.details-section {
  background: var(--medieval-cream);
  position: relative;
}

.details-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--texture-paper);
  opacity: 0.9;
  pointer-events: none;
}

.calendar-container,
.countdown-container,
.venue-section {
  border: 3px solid var(--medieval-gold);
  padding: 20px;
  margin: 30px 0;
}

.wedding-day {
  color: var(--medieval-red);
  font-weight: bold;
}
```

**Ожидаемый результат**: Details-секция имеет декоративные рамки и текстуру пергамента

---

### Этап 4: Настройка типографики (2–3 часа)

#### Задача 4.1: Обновить шрифтовые переменные
**Файл**: `src/medieval-styles.css`  
**Действие**: Добавить шрифтовые переменные

```css
:root {
  /* Шрифты */
  --font-medieval: "UnifrakturMaguntia", "Cinzel Decorative", "Trajan Pro", serif;
  --font-script: "Dancing Script", "Great Vibes", cursive;
  --font-body: "Crimson Text", Georgia, serif;
  
  /* Цвета */
  --medieval-gold: #c9a55c;
  --medieval-gold-dark: #b8944e;
  --medieval-red: #8b3a3a;
  --medieval-red-dark: #6b2a2a;
  --medieval-brown: #5c4033;
  --medieval-brown-dark: #3e2b22;
  --medieval-cream: #f5f1e8;
  --medieval-black: #2c241b;
}
```

**Ожидаемый результат**: Все шрифты настроены согласно дизайн-гайду

---

#### Задача 4.2: Обновить типографику заголовков
**Файл**: `src/components/*.{css,jsx}`  
**Действие**: Применить шрифтовую пару ко всем заголовкам

```css
h1, h2, h3 {
  font-family: var(--font-medieval);
  color: var(--medieval-brown);
}

h1 {
  font-size: 3.5rem;
  margin-bottom: 30px;
}

h2 {
  font-size: 2.5rem;
  margin-bottom: 25px;
}

h3 {
  font-size: 1.8rem;
  color: var(--medieval-red);
}
```

**Ожидаемый результат**: Все заголовки используют средневековые шрифты

---

### Этап 5: Тестирование и полировка (2–3 часа)

#### Задача 5.1: Проверить адаптивность
**Действие**: Тестировать на мобильных устройствах

- [ ] Mobile (≤480px): шрифты уменьшены, рамки утончены
- [ ] Tablet (≤768px): двухколоночные сетки → одна колонка
- [ ] Desktop (>1024px): полная версия

**Ожидаемый результат**: Сайт корректно отображается на всех устройствах

---

#### Задача 5.2: Проверить производительность
**Действие**: Измерить время загрузки и плавность анимаций

- [ ] Lighthouse score ≥90
- [ ] Анимации не вызывают прокрутку (layout shift)
- [ ] Текстуры не перегружают браузер

**Ожидаемый результат**: Сайт загружается быстро и плавно работает

---

#### Задача 5.3: Проверить доступность
**Действие**: Тестирование контрастности и навигации

- [ ] Контрастность текста ≥4.5:1 (WCAG AA)
- [ ] Кнопки имеют фокусное состояние
- [ ] Скринридеры читают декоративные элементы как текст

**Ожидаемый результат**: Сайт доступен для всех пользователей

---

## 📊 Метрики успеха

### Критерии завершения проекта

| Критерий | Целевое значение | Текущее значение |
|----------|------------------|------------------|
| Активированные секции | 8/8 | 1/8 (HeroCard) |
| Применение текстур | 100% | 0% |
| Декоративные элементы | 100% | 0% |
| Шрифтовая пара | 100% | 0% |
| Адаптивность | 100% | Не проверено |

### План-график

| Этап | Время | Статус |
|------|-------|--------|
| Активация компонентов | 2–3 часа | ⏳ В работе |
| Применение текстур | 3–4 часа | ⏳ Ожидание |
| Добавление декора | 4–5 часов | ⏳ Ожидание |
| Настройка типографики | 2–3 часа | ⏳ Ожидание |
| Тестирование | 2–3 часа | ⏳ Ожидание |

**Общее время**: 13–17 часов  
**Оценка**: 1–2 рабочих дня

---

## 🎯 Ключевые вехи

### Веха 1: Активация компонентов (через 2–3 часа)
- [x] App.jsx обновлён
- [ ] HeroCard обновлён
- [ ] Все секции отображаются

### Веха 2: Применение текстур и рамок (через 6–7 часов)
- [x] Активация компонентов
- [ ] medieval-styles.css обновлён
- [ ] Hero.css обновлён
- [ ] Все секции имеют текстуру пергамента

### Веха 3: Добавление декора (через 10–12 часов)
- [x] Применение текстур
- [ ] Intro.css обновлён
- [ ] Timeline.css обновлён
- [ ] Details.css обновлён
- [ ] Все секции имеют декоративные элементы

### Веха 4: Настройка типографики (через 13–15 часов)
- [x] Добавление декора
- [ ] Шрифтовые переменные настроены
- [ ] Типографика заголовков обновлена
- [ ] Все тексты используют правильные шрифты

### Веха 5: Тестирование и полировка (через 16–18 часов)
- [x] Настройка типографики
- [ ] Адаптивность проверена
- [ ] Производительность проверена
- [ ] Доступность проверена
- [ ] Проект готов к запуску

---

## 📝 Примечания

### Важные моменты

1. **Не удалять существующие элементы**: Все текущие компоненты должны быть интегрированы в новую структуру, а не заменены полностью.

2. **Сохранить функциональность**: Обратный отсчёт, форма RSVP, ссылки на карты — все функции должны работать корректно.

3. **Текстуры оптимизировать**: SVG-фильтры для текстур могут быть тяжёлыми — использовать с осторожностью.

4. **Шрифты подгрузить**: Если используются Google Fonts или другие CDN, добавить `<link>` в `index.html`.

5. **Тестировать на реальных устройствах**: Не полагаться только на эмуляторы браузера.

---

## 🚀 Следующие шаги

1. **Начать с Этапа 1** (активация компонентов)
2. **После каждого этапа** — проверить результат в браузере
3. **При возникновении проблем** — вернуться к предыдущему этапу и исправить
4. **До завершения проекта** — не запускать на production

---

## 📞 Контакты

**Проект**: Свадьба Анны и Алексея  
**Дата**: 31 июля 2027  
**Дизайн-гайд**: `.github/modernize/DESIGN_GUIDE.md`  
**План реализации**: `.github/modernize/PLAN.md`
