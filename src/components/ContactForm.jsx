import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email) {
            // Simulate submission
            setSubmitted(true);
            // Reset after 3 seconds
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', message: '' });
            }, 5000);
        }
    };

    return (
        <section id="contact" className="contact-section">
            <h2>Get in Touch</h2>
            <div className="contact-form-container">
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-input"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <span className="input-highlight"></span>
                    </div>

                    <div className="input-group">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <span className="input-highlight"></span>
                    </div>

                    <div className="input-group">
                        <label htmlFor="message" className="form-label">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            className="form-textarea"
                            placeholder="How can we help you?"
                            value={formData.message}
                            onChange={handleChange}
                        ></textarea>
                        <span className="input-highlight"></span>
                    </div>

                    <button type="submit" className="submit-btn" disabled={submitted}>
                        {submitted ? "Message Sent!" : "Send Message"}
                    </button>

                    {submitted && (
                        <div className="success-message">
                            Thank you! We have received your message and will reach out shortly.
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
