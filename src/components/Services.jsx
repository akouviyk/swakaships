import './Services.css';

const services = [
  { icon: '🗃️', title: 'Personal Packages', desc: 'Clothing, electronics, household goods — if you ordered it online or packed it up, we can get it to you in the VI.' },
  { icon: '🛋️', title: 'Furniture & Appliances', desc: 'Moving? Upgrading your home? We handle oversized items and major appliances with care.' },
  { icon: '🏪', title: 'Business Cargo', desc: 'Inventory, supplies, equipment — we partner with VI businesses to keep shelves stocked and operations running.' },
  { icon: '🚗', title: 'Vehicles', desc: 'Shipping a car or motorcycle from the mainland? We handle vehicle freight with the proper documentation.' },
  { icon: '🎁', title: 'Gift Consolidation', desc: 'Shop stateside then send us everything at once. We consolidate multiple packages into one shipment to save you money.' },
  { icon: '⚡', title: 'Express Service', desc: 'Need it fast? Our express lane moves your cargo to the front of the line for time-sensitive shipments.' },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">
        <p className="section-label">What We Carry</p>
        <h2>Our Services</h2>
        <p className="section-sub">From a single box to a full container — we've got you covered.</p>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
