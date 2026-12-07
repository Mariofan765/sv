import '../App.css';

const contacts = [
  { role: 'Анна, невеста', phone: '+7 980 538-92-98', href: 'tel:+79805389298' },
  { role: 'Алексей, жених', phone: '+7 910 285-78-95', href: 'tel:+79102857895' },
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
    </section>
  );
}

export default Contact;