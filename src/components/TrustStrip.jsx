import './TrustStrip.css';

const testimonials = [
  { name: 'Monique A.', island: 'St. Thomas', text: 'Finally a service that gets it. My packages always arrive in perfect condition. Swaka Ships is the real deal.', stars: 5 },
  { name: 'Rashid V.',  island: 'St. Croix',  text: 'Used them to ship my whole apartment from Florida. Affordable, professional, kept me updated the entire time.', stars: 5 },
  { name: 'Tanya B.',   island: 'St. John',   text: "I order from Amazon and just send everything to their address first. So easy — I'll never go back to the old way.", stars: 5 },
];

export default function TrustStrip() {
  return (
    <section className="trust">
      <div className="trust-inner">
        <p className="section-label">Island Approved</p>
        <h2>What VI Folks Are Saying</h2>
        <p className="section-sub">Real customers, real shipments, real results.</p>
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
          <div className="trust-badge">Secure Handling</div>
          <div className="trust-badge">Licensed LLC</div>
          <div className="trust-badge">5-Star Service</div>
          <div className="trust-badge">Island-Owned & Operated</div>
        </div>
      </div>
    </section>
  );
}
