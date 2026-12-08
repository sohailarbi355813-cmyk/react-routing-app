import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section>
      <div className="page-header">
        <h1>Projects</h1>
        <p className="lead">
          Select any project below to test dynamic route parameters (
          <code>/projects/:id</code>).
        </p>
      </div>

      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.id} className="card">
            <span className="tag">{project.tag}</span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <div className="actions">
              <Link
                to={`/projects/${project.id}`}
                className="btn btn-secondary"
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
