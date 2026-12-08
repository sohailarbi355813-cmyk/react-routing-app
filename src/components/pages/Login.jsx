import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [status, setStatus] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.target).get('email')?.toString().trim();
    setStatus(`Signed in as ${email}`);
    e.target.reset();
  }

  return (
    <section className="card form-box">
      <h1>Sign In</h1>
      <p className="muted">Access your saved orders and warranty info.</p>
      <form onSubmit={handleSubmit} className="form">
        <input name="email" type="email" placeholder="Email address" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit" className="btn btn-primary">Sign In</button>
      </form>
      {status && <p className="notice">{status}</p>}
      <p className="muted">
        New to Northline? <Link to="/register" className="text-link">Create an account</Link>
      </p>
    </section>
  );
}
