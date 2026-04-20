import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">Swaka Ships</span>
          <p>Making it easy to ship from the US mainland to the US Virgin Islands. Licensed. Reliable. Island-proud.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>
        <div className="footer-links">
          <h4>Navigate</h4>
          <ul>
            {['How It Works','Services','Pricing','FAQ','Contact'].map(l => (
              <li key={l}><a href={`#${l.toLowerCase().replace(/\s+/g,'-')}`}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-links">
          <h4>Islands</h4>
          <ul>
            <li>St. Thomas (STT)</li>
            <li>St. Croix (STX)</li>
            <li>St. John (STJ)</li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li>hello@swakaships.com</li>
            <li>US Virgin Islands</li>
            <li>Mon–Fri · 8am–6pm AST</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Swaka Ships LLC · All Rights Reserved</p>
        <p>Shipping with care from the States to the VI</p>
      </div>
    </footer>
  );
}
