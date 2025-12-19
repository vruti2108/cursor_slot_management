import './Hero.css';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero = ({ onCtaClick }: HeroProps) => {
  return (
    <section className="hero card">
      <div className="hero-content">
        <div>
          <p className="eyebrow">CEO Connect</p>
          <h1>
            Make meaningful connections
            <span className="gradient"> with confidence.</span>
          </h1>
          <p className="subtitle">
            Request time with the CEO, track status, and receive tailored responses — all in a clean,
            responsive experience.
          </p>
          <div className="hero-actions">
            <button className="primary" onClick={onCtaClick}>
              Connect with CEO
            </button>
            <span className="hint">Fast approval • Custom messages • Email updates</span>
          </div>
        </div>
        <div className="hero-badge">
          <p>Trusted flow</p>
          <h3>Submit → Review → Approve</h3>
          <p className="small">Clear statuses, instant notifications, human touch.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

