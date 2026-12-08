import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="detail-box">
      <span className="tag">404</span>
      <h1>Page not found</h1>
      <p className="lead">
        The route you visited does not exist in this single-page app.
      </p>
      <div className="actions">
        <Link to="/" className="btn btn-primary">
          Go Back Home
        </Link>
      </div>
    </section>
  );
}
