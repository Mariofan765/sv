import '../App.css';

const contacts = [
  { role: 'Алла, организатор', phone: '+7 960 123 71 05', href: 'tel:+79601237105' },
];

function Contact() {
  return (
    <section className="section contacts-section">
      <p className="eyebrow">Остались вопросы?</p>
      <h2>Мы на связи</h2>
      <div className="contacts">
        {contacts.map((contact) => (
          <a key={contact.href} href={contact.href}>
            <span className="icon-seal" aria-hidden="true">✆</span>
            <span>
              <small>{contact.role}</small>
              {contact.phone}
            </span>
          </a>
        ))}
      </div>
      <p className="contacts-cta">
        <a className="btn" href="/rsvp">Заполнить анкету гостя</a>
      </p>
    </section>
  );
}

export default Contact;