import './Hero.css';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero = ({ onCtaClick }: HeroProps) => {
  return (
    <section className="hero-full">
      <div className="hero-content-full">
        <div className="hero-main">
          <p className="eyebrow">ExceLink</p>
          <h1>
            Connect with excellence
            <span className="gradient"> seamlessly.</span>
          </h1>
          <p className="subtitle">
            Request time with leadership, track status, and receive tailored responses — all in a clean,
            responsive experience.
          </p>
          <div className="hero-actions">
            <button className="primary" onClick={onCtaClick}>
              Connect Now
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

