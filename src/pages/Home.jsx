import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <div className="page-header">
        <span className="tag">Single Page Application</span>
        <h1>Fast client-side routing with React Router</h1>
        <p className="lead">
          Click through the navigation links above and notice the URL updates
          instantly without triggering a full browser refresh.
        </p>

        <div className="actions">
          <Link to="/projects" className="btn btn-primary">
            Browse Projects
          </Link>
          <Link to="/about" className="btn btn-secondary">
            How It Works
          </Link>
        </div>
      </div>

      <div className="card-grid">
        <article className="card">
          <h3>Instant Transitions</h3>
          <p>
            Only the page component inside the main container swaps out when
            you switch routes—the navbar and footer stay mounted.
          </p>
        </article>

        <article className="card">
          <h3>Dynamic URLs</h3>
          <p>
            Routes like <code>/projects/:id</code> read parameters straight
            from the address bar using <code>useParams</code>.
          </p>
        </article>

        <article className="card">
          <h3>404 Fallback</h3>
          <p>
            Any unrecognized URL is caught by a wildcard route and displays a
            clean Not Found screen instead of breaking.
          </p>
        </article>
      </div>
    </section>
  );
}
