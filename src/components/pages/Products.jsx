import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';

const categories = ['All', 'Audio', 'Keyboards', 'Workspace'];

export default function Products({ onAdd }) {
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? products : products.filter((p) => p.category === cat);

  return (
    <section>
      <h1>Shop Gear</h1>
      <div className="row filters">
        {categories.map((c) => (
          <button key={c} type="button" className={cat === c ? 'btn btn-primary' : 'btn'} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {list.map((p) => (
          <article key={p.id} className="card">
            <span className="tag">{p.category}</span>
            <h3>{p.name}</h3>
            <p className="muted">{p.desc}</p>
            <div className="row between">
              <strong>${p.price}</strong>
              <div className="row">
                <Link to={`/products/${p.id}`} className="btn">Details</Link>
                <button type="button" className="btn btn-primary" onClick={onAdd}>Add</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
