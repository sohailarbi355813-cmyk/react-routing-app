export default function About() {
  return (
    <section>
      <div className="page-header">
        <h1>About Me</h1>
        <p className="lead">
          I&apos;m a computer science student and frontend developer focused on
          turning practical ideas into fast, well-structured web applications.
        </p>
      </div>

      <div className="card-grid">
        <article className="card">
          <h2>Core Stack</h2>
          <p>
            React, JavaScript (ES6+), HTML5, CSS3, Vite, and Git/GitHub for
            version control and collaboration.
          </p>
        </article>

        <article className="card">
          <h2>How I Work</h2>
          <p>
            I keep components small, prioritize readable code, and test layouts
            across desktop and mobile breakpoints.
          </p>
        </article>

        <article className="card">
          <h2>What&apos;s Next</h2>
          <p>
            Currently exploring backend REST APIs, database modeling, and
            full-stack deployment workflows.
          </p>
        </article>
      </div>
    </section>
  );
}
