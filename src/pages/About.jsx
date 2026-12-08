export default function About() {
  return (
    <section>
      <div className="page-header">
        <h1>About This App</h1>
        <p className="lead">
          In a traditional multi-page site, every link sends a request for a
          brand new HTML file. In a React SPA, JavaScript intercepts link clicks
          and updates the view right in the browser.
        </p>
      </div>

      <div className="card-grid">
        <article className="card">
          <h2>BrowserRouter</h2>
          <p>
            Wraps the app and connects React to the browser&apos;s History API
            so forward, back, and bookmarking work normally.
          </p>
        </article>

        <article className="card">
          <h2>Routes &amp; Route</h2>
          <p>
            Matches the current URL path against defined patterns and renders
            the matching page component.
          </p>
        </article>

        <article className="card">
          <h2>Link &amp; NavLink</h2>
          <p>
            Replaces standard <code>&lt;a&gt;</code> tags so navigation changes
            the URL without reloading the page.
          </p>
        </article>
      </div>
    </section>
  );
}
