import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Order Support',
    message: '',
  });
  const [submittedName, setSubmittedName] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedName(form.name.trim() || 'there');
    setForm({
      name: '',
      email: '',
      topic: 'Order Support',
      message: '',
    });
  }

  return (
    <section>
      <div className="page-header">
        <h1>Contact Support</h1>
        <p className="lead">
          Questions about shipping, compatibility, or bulk team orders? Send us
          a note and our team will reply within one business day.
        </p>
      </div>

      <div className="split-grid">
        <aside className="info-card">
          <h2>Customer Care</h2>
          <p>
            Reach out directly for warranty claims, order tracking, or product
            recommendations.
          </p>

          <ul className="info-list">
            <li>
              <strong>Email</strong>
              support@northlinegear.com
            </li>
            <li>
              <strong>Hours</strong>
              Mon&ndash;Fri, 9:00 AM &ndash; 6:00 PM PST
            </li>
            <li>
              <strong>Studio</strong>
              1420 Harbor Ave, Seattle, WA
            </li>
          </ul>
        </aside>

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="topic">Topic</label>
              <select
                id="topic"
                name="topic"
                value={form.topic}
                onChange={handleChange}
              >
                <option value="Order Support">Order Support</option>
                <option value="Warranty & Returns">Warranty &amp; Returns</option>
                <option value="Team / Wholesale">Team / Wholesale Orders</option>
                <option value="Product Question">Product Question</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="How can we help?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>

          {submittedName && (
            <div className="notice" role="status">
              Thanks, {submittedName}! We&apos;ve received your message and will
              reply shortly.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
