import './TrustStrip.css';

const stats = [
  { num: '3', label: 'Islands Served' },
  { num: '7–14', label: 'Day Delivery' },
  { num: '100%', label: 'Licensed & Compliant' },
  { num: '$0', label: 'Hidden Fees' },
];

const testimonials = [
  {
    name: 'Monique A.',
    island: 'St. Thomas',
    text: "I was nervous about shipping my electronics. Swaka Ships walked me through everything, kept me updated, and my stuff arrived in perfect condition. Finally a service that gets it.",
    stars: 5,
  },
  {
    name: 'Rashid V.',
    island: 'St. Croix',
    text: "Shipped my entire apartment from Florida when I relocated. They were affordable, professional, and I always knew where my cargo was. I won't use anyone else.",
    stars: 5,
  },
  {
    name: 'Tanya B.',
    island: 'St. John',
    text: "I ship my Amazon orders to their mainland address now. One consolidated shipment, one price, no drama. Game changer for island life.",
    stars: 5,
  },
];

export default function TrustStrip() {
  return (
    <section className="trust">
      <div className="trust-inner">

        {/* Stats bar */}
        <div className="stats-bar">
          {stats.map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <p className="section-label" style={{ marginTop: '5rem' }}>Real Customers</p>
        <h2>VI Residents Trust Swaka Ships</h2>
        <p className="section-sub">From single packages to full relocations — here's what people are saying.</p>

        <div className="testimonials">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="stars">{'★'.repeat(t.stars)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="avatar">{t.name[0]}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.island}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="trust-badges">
          <div className="trust-badge">✓ Secure Handling</div>
          <div className="trust-badge">✓ Licensed LLC</div>
          <div className="trust-badge">✓ USVI Compliant</div>
          <div className="trust-badge">✓ Island-Owned & Operated</div>
          <div className="trust-badge">✓ Transparent Pricing</div>
        </div>
      </div>
    </section>
  );
}
