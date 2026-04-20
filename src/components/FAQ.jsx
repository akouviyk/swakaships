import { useState } from 'react';
import './FAQ.css';

const faqs = [
  { q: 'Which islands do you ship to?', a: 'We ship to all three major US Virgin Islands — St. Thomas (STT), St. Croix (STX), and St. John (STJ).' },
  { q: 'How long does shipping take?', a: 'Standard shipping typically takes 7–14 days depending on origin and destination island. Express options are available for faster delivery.' },
  { q: 'Can I ship from Amazon or other online retailers directly?', a: 'Yes! You can use our mainland address as your shipping destination. We accept packages from any US retailer and consolidate them for the ocean voyage.' },
  { q: 'What items can\'t be shipped?', a: 'We follow all USVI import regulations. Prohibited items include hazardous materials, certain firearms, and perishable goods without proper documentation. Contact us if you\'re unsure about a specific item.' },
  { q: 'Do you offer pickup on-island?', a: 'We have a pickup location for each island and are working on last-mile delivery options. Reach out and we\'ll coordinate the best option for you.' },
  { q: 'Is Swaka Ships a licensed company?', a: 'Yes! Swaka Ships operates as a licensed LLC. We are fully compliant with US and USVI import/export regulations.' },
  { q: 'How do I get a quote?', a: 'Just reach out via the contact form below or send us a message with the dimensions/weight of your shipment and we\'ll get back to you quickly with a price.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="faq-inner">
        <p className="section-label">Got Questions?</p>
        <h2>FAQs</h2>
        <p className="section-sub">Everything you need to know about shipping to the VI.</p>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? 'open' : ''}`} key={i} onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-q">
                <span>{f.q}</span>
                <span className="faq-arrow">{open === i ? '▲' : '▼'}</span>
              </div>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
