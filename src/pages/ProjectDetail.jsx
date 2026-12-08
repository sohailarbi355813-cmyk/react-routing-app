import { Link, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="detail-box">
        <h1>Project not found</h1>
        <p className="lead">
          Sorry, we couldn&apos;t find a project matching &ldquo;{id}&rdquo;.
        </p>
        <div className="actions">
          <Link to="/projects" className="btn btn-primary">
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-box">
      <span className="tag">{project.tag}</span>
      <h1>{project.title}</h1>
      <p className="lead">{project.details}</p>

      <ul className="stack-list" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech} className="stack-item">
            {tech}
          </li>
        ))}
      </ul>

      <div className="actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/projects')}
        >
          &larr; Back to Projects
        </button>
      </div>
    </section>
  );
}
