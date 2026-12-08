import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const categories = ['All', 'Audio', 'Keyboards', 'Workspace', 'Accessories'];

export default function Products({ onAddToBag }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section>
      <div className="page-header">
        <h1>Shop Desk &amp; Audio Gear</h1>
        <p className="lead">
          Hardware essentials crafted from anodized aluminum, merino wool, and
          long-lasting components.
        </p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category
                ? 'filter-btn active'
                : 'filter-btn'
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {visibleProducts.map((product) => (
          <article key={product.id} className="card">
            <div className="card-top">
              <span className="tag">{product.category}</span>
              {product.badge && <span className="badge">{product.badge}</span>}
            </div>
            <h2>{product.name}</h2>
            <p>{product.summary}</p>
            <div className="card-footer">
              <span className="price">${product.price}</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-secondary"
                >
                  Details
                </Link>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onAddToBag}
                >
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
