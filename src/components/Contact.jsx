import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', island: '', message: '' });
  const [sent, setSent] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-text">
          <p className="section-label light">Ready to Ship?</p>
          <h2>Let's Get It Moving</h2>
          <p>Drop us a message and we'll get back to you quickly. Whether you have a question or are ready to book — we're here.</p>
          <div className="contact-details">
            <div className="contact-detail"><span className="contact-detail-icon">✉</span> hello@swakaships.com</div>
            <div className="contact-detail"><span className="contact-detail-icon">📍</span> US Virgin Islands</div>
            <div className="contact-detail"><span className="contact-detail-icon">🕐</span> Mon–Fri · 8am–6pm AST</div>
          </div>
          <div className="island-icons">
            <div className="island-badge">St. Thomas (STT)</div>
            <div className="island-badge">St. Croix (STX)</div>
            <div className="island-badge">St. John (STJ)</div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="success-msg">
              <div className="success-icon">🎉</div>
              <h3>Message Received!</h3>
              <p>We'll be in touch real soon. Welcome to the Swaka Ships family.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input name="name" type="text" placeholder="Jane Smith" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input name="email" type="email" placeholder="jane@email.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Destination Island</label>
                <select name="island" value={form.island} onChange={handleChange} required>
                  <option value="">Select an island...</option>
                  <option>St. Thomas (STT)</option>
                  <option>St. Croix (STX)</option>
                  <option>St. John (STJ)</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div className="form-group">
                <label>What are you shipping?</label>
                <textarea name="message" rows="4" placeholder="e.g. 3 boxes of clothing and a small TV, approx. 60 lbs..." value={form.message} onChange={handleChange} required />
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
