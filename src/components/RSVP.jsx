import { useState, useRef } from 'react';
import '../App.css';

// ФИО: минимум три слова (фамилия имя отчество или три слова для пары), только буквы/дефис/пробелы
const NAME_RE = /^[А-Яа-яЁёA-Za-z]+(?:[ -][А-Яа-яЁёA-Za-z]+){2,}$/;

// Телефон: +7 и 10 цифр после кода (допускаются скобки, пробелы, дефисы как разделители)
const PHONE_RE = /^\+7 \d{3} \d{3}-\d{2}-\d{2}$/;

function normalizePhone(raw) {
  const digits = String(raw).replace(/\D/g, '');
  let national = null;
  if (digits.length === 10) national = digits; // 89001234567 → 9001234567
  else if (digits.length === 11 && digits[0] === '7') national = digits.slice(1);
  else if (digits.length === 11 && digits[0] === '8') national = digits.slice(1);
  if (!national || !national.startsWith('9')) return null; // мобильный: код начинается с 9
  return `+7 ${national.slice(0, 3)} ${national.slice(3, 6)}-${national.slice(6, 8)}-${national.slice(8, 10)}`;
}

// Контакт организатора для вопросов гостей — блок под анкетой
const organizer = { role: 'Алла, организатор', phone: '+7 960 123 71 05', href: 'tel:+79601237105' };

function RSVP() {
  const [status, setStatus] = useState('idle'); // idle | sending | saved | error
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validate = () => {
    const next = {};
    const name = String(formRef.current.name.value).trim().replace(/\s+/g, ' ');
    if (!NAME_RE.test(name)) {
      next.name = 'Укажите ФИО полностью — три слова через пробел (например, Иванов Иван Иванович).';
    }
    const phone = normalizePhone(formRef.current.phone.value);
    if (!phone || !PHONE_RE.test(phone)) {
      next.phone = 'Укажите телефон в формате +7 900 000-00-00.';
    }
    setErrors(next);
    return Object.keys(next).length === 0 ? { name, phone } : null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const values = validate();
    if (!values) {
      setStatus('idle');
      // Подскроллим к первому ошибочному полю
      formRef.current.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setStatus('sending');
    try {
      // Radio-кнопки (присутствие, транспорт) собираем через FormData:
      // без этого их выбор не попадал в запрос и сервер ставил значения по умолчанию
      const formData = new FormData(formRef.current);
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          guests: formData.get('guests'),
          attendance: formData.get('attendance'),
          transport: formData.get('transport'),
          'return-transport': formData.get('return-transport'),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('saved');
      formRef.current.reset();
      setErrors({});
    } catch (err) {
      console.error('RSVP save failed:', err);
      setStatus('error');
    }
  };

  const onFieldChange = (field) => () => setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <section id="rsvp" className="section rsvp-section">
      <div className="rsvp-intro">
        <p className="eyebrow">Будете ли вы с нами?</p>
        <h2>Анкета гостя</h2>
        <p className="lead compact" style={{ margin: '0 auto' }}>
          Пожалуйста, заполните небольшую анкету. Так мы узнаем, кого ждать, кому нужен автобус.
        </p>
        <div className="rsvp-meta">📅 31 июля 2027 · суббота</div>
        <strong className="rsvp-deadline">Ответьте, пожалуйста, до 1 июня 2027 года</strong>
      </div>

      <form className="rsvp-form" onSubmit={handleSubmit} ref={formRef} noValidate>
        <div className={`field full${errors.name ? ' has-error' : ''}`}>
          <label htmlFor="name">Ваше имя и фамилия *</label>
          <input type="text" id="name" name="name" placeholder="Например, Иван и Мария Петровы" onChange={onFieldChange('name')} />
          {errors.name
            ? <span className="field-error">{errors.name}</span>
            : <span className="hint">Если отвечаете за семью или пару, укажите всех гостей.</span>}
        </div>

        <div className={`field${errors.phone ? ' has-error' : ''}`}>
          <label htmlFor="phone">Телефон для связи *</label>
          <input type="tel" id="phone" name="phone" placeholder="+7 900 000-00-00" onChange={onFieldChange('phone')} />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="field">
          <label htmlFor="guests">Количество гостей</label>
          <div className="select-wrap">
            <select id="guests" name="guests">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="field full choice-group">
          <legend className="field-label">Сможете ли вы присутствовать? *</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="attendance" value="yes" defaultChecked /> С радостью буду</label>
            <label className="choice"><input type="radio" name="attendance" value="no" /> К сожалению, не смогу</label>
          </div>
        </fieldset>

        <fieldset className="field full choice-group">
          <legend className="field-label">Как вы планируете добраться? *</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="transport" value="bus" /> На свадебном автобусе</label>
            <label className="choice"><input type="radio" name="transport" value="own" /> Самостоятельно</label>
          </div>
        </fieldset>

        <fieldset className="field full choice-group">
          <legend className="field-label">Как вы планируете добираться обратно? *</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="return-transport" value="bus" /> На автобусе до Памятника Славы</label>
            <label className="choice"><input type="radio" name="return-transport" value="own" defaultChecked /> Самостоятельно</label>
          </div>
        </fieldset>

        {status === 'saved' && (
          <p className="form-message success">Спасибо! Ваш ответ сохранен. До встречи 31 июля 2027 года 🤍</p>
        )}
        {status === 'error' && (
          <p className="form-message error">Не удалось отправить анкету — похоже, проблема с соединением. Попробуйте еще раз чуть позже.</p>
        )}

        <button type="submit" className="btn submit-btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Отправляем…' : 'Отправить ответ'}
        </button>
        <p className="privacy-note">Ответ увидят только Алексей и Анна.</p>
      </form>

      <div className="rsvp-contacts">
        <p className="eyebrow">Остались вопросы?</p>
        <div className="contacts">
          <a href={organizer.href}>
            <span className="icon-seal" aria-hidden="true">✆</span>
            <span>
              <small>{organizer.role}</small>
              {organizer.phone}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default RSVP;
