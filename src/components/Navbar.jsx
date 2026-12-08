import { Link, NavLink } from 'react-router-dom';

const getLinkClass = ({ isActive }) =>
  isActive ? 'nav-link active' : 'nav-link';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          DevSpace
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {/* `end` ensures Home only stays active on exact "/" */}
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
          <NavLink to="/projects" className={getLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={getLinkClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
