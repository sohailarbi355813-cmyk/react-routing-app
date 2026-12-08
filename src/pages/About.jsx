export default function About() {
  return (
    <section>
      <div className="page-header">
        <span className="tag">Our Story</span>
        <h1>Designed for calm, uncluttered workspaces.</h1>
        <p className="lead">
          Northline started in 2023 with one goal: replace flimsy plastic desk
          accessories with quiet, durable hardware you enjoy using every day.
        </p>
      </div>

      <div className="card-grid">
        <article className="card">
          <h2>Precision Materials</h2>
          <p>
            From CNC-milled aluminum stands to natural merino felt mats, every
            piece is chosen for longevity and tactile feel.
          </p>
        </article>

        <article className="card">
          <h2>Repair-First Design</h2>
          <p>
            Hot-swappable switches, standard USB-C ports, and replaceable ear
            pads mean your gear lasts years instead of months.
          </p>
        </article>

        <article className="card">
          <h2>Direct to You</h2>
          <p>
            We design in small batches and ship directly from our warehouse so
            quality stays high without retail markups.
          </p>
        </article>
      </div>

      <div className="card-grid" style={{ marginTop: '1.25rem' }}>
        <article className="card">
          <h3>40+ Countries</h3>
          <p>Worldwide tracked shipping with local customs support.</p>
        </article>
        <article className="card">
          <h3>15,000+ Customers</h3>
          <p>Trusted by remote engineers, writers, and designers.</p>
        </article>
        <article className="card">
          <h3>2-Year Coverage</h3>
          <p>Fast support and replacement parts whenever you need them.</p>
        </article>
      </div>
    </section>
  );
}
