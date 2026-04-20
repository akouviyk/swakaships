import './Hero.css';
import heroVideo from '../assets/swakaships.mp4';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-video-wrap">
        <video className="hero-video" src={heroVideo} autoPlay muted loop playsInline />
        <div className="hero-video-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">From the States · To the Islands</p>
        <h1 className="hero-title">Swaka Ships</h1>
        <p className="hero-sub">
          Easy, affordable shipping from the US mainland<br />
          straight to the US Virgin Islands.<br />
          <strong>No drama. Just your stuff, right here.</strong>
        </p>
        <div className="hero-actions">
          <a href="#how-it-works" className="btn-primary">How It Works</a>
          <a href="#contact" className="btn-secondary">Get a Quote</a>
        </div>
        <div className="hero-badges">
          <span>Licensed LLC</span>
          <span>STT · STX · STJ</span>
          <span>Fast &amp; Reliable</span>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
