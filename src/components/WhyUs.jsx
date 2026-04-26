import './WhyUs.css';

const reasons = [
  {
    icon: '🔍',
    title: 'No Hidden Costs',
    desc: "We quote you once. What you see is what you pay. No fuel surcharges, surprise port fees, or documentation add-ons after the fact.",
  },
  {
    icon: '📲',
    title: 'Real-Time Updates',
    desc: "You'll always know where your shipment is. We message you at every milestone — picked up, en route, arrived, ready for pickup.",
  },
  {
    icon: '🤝',
    title: 'Built for VI Residents',
    desc: "We're not a faceless freight corporation. We're island-based, and we understand the VI lifestyle — what people need, when they need it.",
  },
  {
    icon: '📦',
    title: 'Consolidation Saves You Money',
    desc: "Order from multiple stores? Send everything to one address. We bundle it into a single shipment so you pay one rate, not five.",
  },
  {
    icon: '⚡',
    title: 'Fast Turnaround on Quotes',
    desc: "We don't make you wait three business days for a price. Reach out and we'll have a quote back to you the same day.",
  },
  {
    icon: '🛡️',
    title: 'Careful Handling, Every Time',
    desc: "Your cargo is handled with care from the moment it arrives at our mainland address to the moment it's in your hands on-island.",
  },
];

export default function WhyUs() {
  return (
    <section className="whyus" id="why-us">
      <div className="whyus-inner">
        <p className="section-label">Why Swaka Ships</p>
        <h2>The Difference Is in the Details</h2>
        <p className="section-sub">
          Anyone can say they ship to the VI.<br />
          We built Swaka Ships to solve the specific frustrations VI residents actually face.
        </p>
        <div className="whyus-grid">
          {reasons.map((r, i) => (
            <div className="whyus-card" key={i}>
              <div className="whyus-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
