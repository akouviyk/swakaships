import './HowItWorks.css';

const steps = [
  {
    icon: '📋',
    num: '01',
    title: 'Get Your Quote',
    desc: "Tell us what you're shipping and where. We respond fast with a clear, honest price — no surprises, no fine print.",
  },
  {
    icon: '📦',
    num: '02',
    title: 'Ship to Our Address',
    desc: "Send your items — or your Amazon orders — directly to our mainland consolidation address. We take it from there.",
  },
  {
    icon: '🚢',
    num: '03',
    title: 'We Handle Everything',
    desc: "Your cargo is loaded, documented, and shipped. We keep you updated at every step so you always know where your stuff is.",
  },
  {
    icon: '🌴',
    num: '04',
    title: 'Pick Up On-Island',
    desc: "Collect at our location on STT, STX, or STJ — or arrange local delivery. Your goods arrive intact, on time, every time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="how-inner">
        <p className="section-label">Simple 4-Step Process</p>
        <h2>How It Works</h2>
        <p className="section-sub">
          No freight jargon. No confusing forms. Just a clear path from the mainland to your door.
        </p>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step-card" key={i}>
              <div className="step-num">{s.num}</div>
              <div className="step-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="how-cta">
          <a href="#contact" className="btn-primary">Start Your Shipment</a>
        </div>
      </div>
    </section>
  );
}
