import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [status, setStatus] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const name = new FormData(e.target).get('name')?.toString().trim();
    setStatus(`Account created for ${name || 'you'}!`);
    e.target.reset();
  }

  return (
    <section className="card form-box">
      <h1>Create Account</h1>
      <p className="muted">Register to track orders and manage returns.</p>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" type="text" placeholder="Full name" required />
        <input name="email" type="email" placeholder="Email address" required />
        <input name="password" type="password" placeholder="Create password" required />
        <button type="submit" className="btn btn-primary">Sign Up</button>
      </form>
      {status && <p className="notice">{status}</p>}
      <p className="muted">
        Already have an account? <Link to="/login" className="text-link">Sign in</Link>
      </p>
    </section>
  );
}
