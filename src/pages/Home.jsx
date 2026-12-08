import { Link } from 'react-router-dom';
import { products } from '../data/products';

const featured = products.slice(0, 3);

export default function Home() {
  return (
    <section>
      <div className="hero">
        <span className="tag">Spring Collection</span>
        <h1>Thoughtful gear for focused workdays.</h1>
        <p className="lead">
          Minimalist audio, tactile keyboards, and aluminum desk essentials
          built for comfort, clarity, and daily use.
        </p>

        <div className="actions">
          <Link to="/products" className="btn btn-primary">
            Shop All Gear
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Our Story
          </Link>
        </div>
      </div>

      <div className="section-heading">
        <h2>Featured Bestsellers</h2>
        <Link to="/products" className="section-link">
          Browse all {products.length} items &rarr;
        </Link>
      </div>

      <div className="card-grid">
        {featured.map((item) => (
          <article key={item.id} className="card">
            <div className="card-top">
              <span className="tag">{item.category}</span>
              {item.badge && <span className="badge">{item.badge}</span>}
            </div>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <div className="card-footer">
              <span className="price">${item.price}</span>
              <Link to={`/products/${item.id}`} className="btn btn-secondary">
                View Product
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="section-heading">
        <h2>Why Northline</h2>
      </div>

      <div className="card-grid">
        <article className="card">
          <h3>Free Express Shipping</h3>
          <p>
            Complimentary tracked delivery on every order over $75, shipped
            within 24 hours.
          </p>
        </article>

        <article className="card">
          <h3>2-Year Warranty</h3>
          <p>
            Every keyboard, lamp, and headset is backed by full hardware
            replacement coverage.
          </p>
        </article>

        <article className="card">
          <h3>30-Day Home Trial</h3>
          <p>
            Try any product on your own desk for 30 days with free returns if it
            is not the right fit.
          </p>
        </article>
      </div>
    </section>
  );
}
