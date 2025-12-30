import React, { useEffect } from 'react';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import AboutSection from './components/AboutSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import './index.css';

function App() {

  // Minimalist scroll animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .zoom-in-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => animatedElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <QuoteSection />
      <AboutSection />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
