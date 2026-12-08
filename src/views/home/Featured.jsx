import { Link } from 'react-router-dom';
import { products } from '../../data/products';

export default function Featured() {
  return (
    <section className="section">
      <h2>Featured Products</h2>
      <div className="grid">
        {products.slice(0, 2).map((p) => (
          <article key={p.id} className="card">
            <span className="tag">{p.category}</span>
            <h3>{p.name}</h3>
            <p className="muted">{p.desc}</p>
            <div className="row between">
              <strong>${p.price}</strong>
              <Link to={`/products/${p.id}`} className="btn">View</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
