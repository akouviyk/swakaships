import './Pricing.css';

const plans = [
  {
    name: 'Small Box',
    icon: '📦',
    price: 'Starting at $45',
    features: ['Up to 20 lbs', 'Standard delivery', 'Tracking included', 'All 3 islands'],
    cta: 'Get a Quote',
    highlight: false,
  },
  {
    name: 'Large Cargo',
    icon: '🗃️',
    price: 'Starting at $120',
    features: ['Furniture & appliances', 'Priority handling', 'Tracking included', 'On-island delivery options'],
    cta: 'Get a Quote',
    highlight: true,
  },
  {
    name: 'Business Plan',
    icon: '🏪',
    price: 'Custom Pricing',
    features: ['Bulk & recurring shipments', 'Dedicated rep', 'Consolidated shipping', 'Discounted rates'],
    cta: 'Let\'s Talk',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-inner">
        <p className="section-label">Transparent Rates</p>
        <h2>Pricing</h2>
        <p className="section-sub">No hidden fees. No surprises. Just real prices for real people in the VI.</p>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div className={`pricing-card ${p.highlight ? 'featured' : ''}`} key={i}>
              {p.highlight && <div className="popular-badge">Most Popular 🔥</div>}
              <div className="pricing-icon">{p.icon}</div>
              <h3>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul>
                {p.features.map((f, j) => (
                  <li key={j}><span className="check">✅</span> {f}</li>
                ))}
              </ul>
              <a href="#contact" className={`pricing-cta ${p.highlight ? 'cta-primary' : 'cta-outline'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="pricing-note">* Exact pricing based on weight, dimensions, and destination island. Contact us for a precise quote!</p>
      </div>
    </section>
  );
}
