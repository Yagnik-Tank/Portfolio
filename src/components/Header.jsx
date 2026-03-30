import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">Yagnik</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;