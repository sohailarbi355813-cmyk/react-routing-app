const faqs = [
  { q: 'How fast is shipping?', a: 'Orders ship within 24 hours with free delivery over $75.' },
  { q: 'What warranty is included?', a: 'All hardware comes with a standard 2-year warranty.' },
  { q: 'Can I return an item?', a: 'Yes, we offer 30-day hassle-free returns on all orders.' },
];

export default function Faq() {
  return (
    <section className="section">
      <h2>Frequently Asked Questions</h2>
      <div className="grid">
        {faqs.map((item) => (
          <article key={item.q} className="card">
            <h3>{item.q}</h3>
            <p className="muted">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
