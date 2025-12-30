import React from 'react';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import ContactForm from './components/ContactForm';
import './index.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <QuoteSection />
      <ContactForm />

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        background: 'var(--dark)',
        color: 'white',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Cancer Awareness & Support. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>Designed for a cause.</p>
      </footer>
    </div>
  );
}

export default App;
