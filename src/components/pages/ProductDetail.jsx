import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { products } from '../../data/products';

export default function ProductDetail({ onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="card">
        <h1>Product not found</h1>
        <Link to="/products" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  return (
    <article className="card">
      <span className="tag">{product.category}</span>
      <h1>{product.name}</h1>
      <p className="price">${product.price}</p>
      <p className="muted">{product.desc}</p>
      <div className="row">
        <button type="button" className="btn btn-primary" onClick={() => { onAdd(); setAdded(true); }}>
          {added ? 'Added to Bag' : 'Add to Bag'}
        </button>
        <button type="button" className="btn" onClick={() => navigate('/products')}>
          &larr; Back to Shop
        </button>
      </div>
    </article>
  );
}
