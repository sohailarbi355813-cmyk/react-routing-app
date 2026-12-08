import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductDetail({ onAddToBag }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <section className="detail-box">
        <h1>Product not found</h1>
        <p className="lead">
          Sorry, we couldn&apos;t find an item matching &ldquo;{id}&rdquo;.
        </p>
        <div className="actions">
          <Link to="/products" className="btn btn-primary">
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  function handleAdd() {
    onAddToBag();
    setAdded(true);
  }

  return (
    <section className="detail-box">
      <div className="card-top" style={{ justifyContent: 'flex-start' }}>
        <span className="tag">{product.category}</span>
        {product.badge && <span className="badge">{product.badge}</span>}
      </div>

      <h1>{product.name}</h1>

      <div className="detail-meta">
        <span className="detail-price">${product.price}</span>
        <span>&#9733; {product.rating} / 5.0</span>
        <span className="stock-note">In stock &middot; Ships within 24h</span>
      </div>

      <p className="lead">{product.description}</p>

      <ul className="specs-list" aria-label="Product specifications">
        {product.specs.map((spec) => (
          <li key={spec} className="spec-item">
            {spec}
          </li>
        ))}
      </ul>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={handleAdd}>
          {added ? 'Added to Bag' : 'Add to Bag'}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/products')}
        >
          &larr; Back to Shop
        </button>
      </div>
    </section>
  );
}
