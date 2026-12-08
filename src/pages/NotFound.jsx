import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="detail-box">
      <span className="tag">404</span>
      <h1>Page not found</h1>
      <p className="lead">
        Sorry, the page you&apos;re looking for doesn&apos;t exist or has been
        moved.
      </p>
      <div className="actions">
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
        <Link to="/products" className="btn btn-secondary">
          Browse Shop
        </Link>
      </div>
    </section>
  );
}
