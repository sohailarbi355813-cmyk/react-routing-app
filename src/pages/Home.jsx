import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <div className="page-header">
        <span className="tag">Frontend Portfolio</span>
        <h1>Building clean, practical web applications</h1>
        <p className="lead">
          I design and build responsive interfaces, lightweight productivity
          tools, and modern web experiences with a focus on everyday usability.
        </p>

        <div className="actions">
          <Link to="/projects" className="btn btn-primary">
            View My Work
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Get in Touch
          </Link>
        </div>
      </div>

      <div className="card-grid">
        <article className="card">
          <h3>Frontend Engineering</h3>
          <p>
            Building responsive, component-driven interfaces with React, modern
            JavaScript, and clean CSS.
          </p>
        </article>

        <article className="card">
          <h3>UI &amp; Usability</h3>
          <p>
            Focusing on clear typography, intuitive navigation flows, and layouts
            that feel natural on any screen size.
          </p>
        </article>

        <article className="card">
          <h3>API Integration</h3>
          <p>
            Connecting web apps to external APIs with reliable loading, empty,
            and error states for smooth user feedback.
          </p>
        </article>
      </div>
    </section>
  );
}
