import './HowItWorks.css';

const steps = [
  { icon: '📋', num: '01', title: 'Get a Quote', desc: "Tell us what you're shipping — boxes, furniture, appliances, vehicles — and we'll give you a fast, honest price." },
  { icon: '📦', num: '02', title: 'Pack & Drop Off', desc: "Ship to our mainland consolidation address. We handle all the freight logistics from there." },
  { icon: '🚢', num: '03', title: 'We Ship It', desc: "Your cargo boards a container headed to the USVI. We keep you updated the whole way." },
  { icon: '🌴', num: '04', title: 'Pick Up On-Island', desc: "Collect at our island location or arrange local delivery to STT, STX, or STJ." },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="how-inner">
        <p className="section-label">Simple Process</p>
        <h2>How It Works</h2>
        <p className="section-sub">Getting things to the VI has never been this straightforward.</p>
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
      </div>
    </section>
  );
}
