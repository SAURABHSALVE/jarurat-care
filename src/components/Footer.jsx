import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Brand Column */}
                <div className="footer-column">
                    <h3>Jarurat Care Foundation</h3>
                    <p className="footer-desc">
                        We are dedicated to bridging the gap in cancer care through awareness,
                        caregiver support, and unwavering hope. Together, we can create a world
                        where no one fights alone.
                    </p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                        <span style={{
                            width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--primary)'
                        }}></span>
                        <span style={{
                            width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--secondary)'
                        }}></span>
                        <span style={{
                            width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-pink)'
                        }}></span>
                    </div>
                </div>

                {/* Quick Links Column */}
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="http://www.jarurat.care" target="_blank" rel="noopener noreferrer">Official Website ↗</a></li>
                        <li><a href="#contact">Contact Support</a></li>
                    </ul>
                </div>

                {/* Founder / Contact Column */}
                <div className="footer-column">
                    <h3>Connect with Founder</h3>
                    <div className="founder-card">
                        <div className="founder-info">
                            <span className="founder-name">Priyanka Joshi</span>
                            <span className="founder-role">Founder</span>
                        </div>

                        <div className="social-icons-container">
                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/in/priyanka-joshi-464706116/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon-btn linkedin"
                                aria-label="LinkedIn"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/jarurat.care/?hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon-btn instagram"
                                aria-label="Instagram"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                        </div>

                        <p className="contact-email">
                            priyanka.joshi@jarurat.care
                        </p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    &copy; {new Date().getFullYear()} Jarurat Care Foundation.
                    Made with <span className="heart">♥</span> for the cause.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
