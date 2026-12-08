import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ bagCount }) {
  const cls = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="brand">Northline</Link>
        <nav className="links">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/products" className={cls}>Shop</NavLink>
          <NavLink to="/about" className={cls}>About</NavLink>
          <NavLink to="/contact" className={cls}>Contact</NavLink>
          <NavLink to="/login" className={cls}>Sign In</NavLink>
          <NavLink to="/register" className={cls}>Sign Up</NavLink>
          <Link to="/products" className="bag">Bag ({bagCount})</Link>
        </nav>
      </div>
    </header>
  );
}
