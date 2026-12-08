import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="card hero">
      <h1>Thoughtful gear for focused workdays.</h1>
      <p className="muted">Minimalist audio, mechanical keyboards, and aluminum desk essentials.</p>
      <div className="row">
        <Link to="/products" className="btn btn-primary">Shop All Gear</Link>
        <Link to="/about" className="btn">Our Story</Link>
      </div>
    </div>
  );
}
