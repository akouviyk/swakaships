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
        <p className="hero-eyebrow">US Mainland → US Virgin Islands</p>
        <h1 className="hero-title">Swaka Ships</h1>
        <p className="hero-sub">
          The simplest way to get your goods from the mainland<br />
          to the Virgin Islands — <strong>without the delays,<br />confusion, or hidden costs.</strong>
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Get a Quote in 2 Minutes</a>
          <a href="#how-it-works" className="btn-secondary">See How It Works</a>
        </div>
        <div className="hero-badges">
          <span>Licensed LLC</span>
          <span>STT · STX · STJ</span>
          <span>No Hidden Fees</span>
          <span>Real-Time Updates</span>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
