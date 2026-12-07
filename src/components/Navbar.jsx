import '../App.css';

function Navbar() {
  return (
    <nav className="topbar" aria-label="Навигация по приглашению">
      <a href="#top" className="monogram-small">А &amp; А</a>
      <div className="nav-links">
        <a href="#details">Детали</a>
        <a href="#dress-code">Дресс-код</a>
        <a href="#rsvp">Ответить</a>
      </div>
    </nav>
  );
}

export default Navbar;