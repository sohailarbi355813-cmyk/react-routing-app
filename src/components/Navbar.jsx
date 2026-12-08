import { Link, NavLink } from 'react-router-dom';

const getLinkClass = ({ isActive }) =>
  isActive ? 'nav-link active' : 'nav-link';

export default function Navbar({ bagCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Northline
        </Link>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Main navigation">
            {/* `end` ensures Home only stays active on exact "/" */}
            <NavLink to="/" end className={getLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={getLinkClass}>
              Shop
            </NavLink>
            <NavLink to="/about" className={getLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={getLinkClass}>
              Contact
            </NavLink>
          </nav>

          <Link to="/products" className="bag-pill">
            Bag ({bagCount})
          </Link>
        </div>
      </div>
    </header>
  );
}
