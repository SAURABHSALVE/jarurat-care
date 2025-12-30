import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-content animate-fade-up">
        <h1>Strength in Unity</h1>
        <p>Together we fight, together we win. Empowering lives through awareness, support, and unwavering hope.</p>
        <div className="hero-btn-group">
          <button onClick={scrollToContact} className="cta-button">
            Get Involved
          </button>
          <button className="cta-button secondary">
            Learn More
          </button>
        </div>
      </div>

      {/* Wave Separator removed */}
    </section>
  );
};

export default Hero;
