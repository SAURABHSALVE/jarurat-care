import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-content animate-fade-in">
        <h1>Strength in Unity</h1>
        <p>Together we fight, together we win. Supporting every step of the journey against cancer.</p>
        <button onClick={scrollToContact} className="cta-button animate-float">
          Get Involved
        </button>
      </div>
    </section>
  );
};

export default Hero;
