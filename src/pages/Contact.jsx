import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const name = new FormData(e.target).get('name')?.toString().trim();
    setSent(name || 'there');
    e.target.reset();
  }

  return (
    <section className="card form-box">
      <h1>Contact Support</h1>
      <p className="muted">Email support@northlinegear.com or send a message below.</p>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" type="text" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
        <textarea name="message" rows="3" placeholder="How can we help?" required />
        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
      {sent && <p className="notice">Thanks, {sent}! We&apos;ll reply shortly.</p>}
    </section>
  );
}
