import '../App.css';

function RSVP() {
  return (
    <section id="rsvp" className="section rsvp-section">
      <div className="rsvp-intro">
        <p className="eyebrow">Будете ли вы с нами?</p>
        <h2>Анкета гостя</h2>
        <p className="lead compact" style={{ margin: '0 auto' }}>
          Пожалуйста, заполните небольшую анкету. Так мы узнаем, кого ждать, кому нужен автобус и какие напитки подготовить.
        </p>
        <div className="rsvp-meta">📅 31 июля 2027 · суббота</div>
        <strong className="rsvp-deadline">Ответьте, пожалуйста, до 1 июня 2027 года</strong>
      </div>

      <form className="rsvp-form" onSubmit={(e) => e.preventDefault()}>
        <div className="field full">
          <label htmlFor="name">Ваше имя и фамилия *</label>
          <input type="text" id="name" name="name" placeholder="Например, Иван и Мария Петровы" required />
          <span className="hint">Если отвечаете за семью или пару, укажите всех гостей.</span>
        </div>

        <div className="field">
          <label htmlFor="phone">Телефон для связи *</label>
          <input type="tel" id="phone" name="phone" placeholder="+7 900 000-00-00" required />
        </div>

        <div className="field">
          <label htmlFor="guests">Количество гостей</label>
          <select id="guests" name="guests">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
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
            <label className="choice"><input type="radio" name="transport" value="undecided" defaultChecked /> Пока не решили</label>
          </div>
        </fieldset>

        <fieldset className="field full choice-group">
          <legend className="field-label">Как вы планируете добираться обратно? *</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="return-transport" value="bus" /> На автобусе в 23:00 до Памятника Славы</label>
            <label className="choice"><input type="radio" name="return-transport" value="own" defaultChecked /> Самостоятельно</label>
          </div>
        </fieldset>

        <fieldset className="field full choice-group">
          <legend className="field-label">Ваше предпочтение в алкоголе *</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="alcohol" value="white" /> Белое вино</label>
            <label className="choice"><input type="radio" name="alcohol" value="red" /> Красное вино</label>
            <label className="choice"><input type="radio" name="alcohol" value="strong" /> Крепкий алкоголь</label>
            <label className="choice"><input type="radio" name="alcohol" value="none" /> Не употребляю алкоголь</label>
          </div>
        </fieldset>

        <div className="field full">
          <label htmlFor="dance">Под какую песню вы точно выйдете танцевать?</label>
          <input type="text" id="dance" name="dance" placeholder="Исполнитель — название песни" />
        </div>

        <div className="field full">
          <label htmlFor="comment">Комментарий</label>
          <textarea id="comment" name="comment" rows={4} placeholder="Пожелания, особенности питания или важная информация"></textarea>
        </div>

        <button type="submit" className="btn submit-btn">Отправить ответ</button>
        <p className="privacy-note">Ответ увидят только Алексей и Анна.</p>
      </form>
    </section>
  );
}

export default RSVP;