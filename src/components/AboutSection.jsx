import React from 'react';
import './AboutSection.css';
import priyankaImg from '../assets/priyanka.png';

const AboutSection = () => {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-image zoom-in-scroll delay-200">
                    <img src={priyankaImg} alt="Priyanka Joshi" />
                </div>
                <div className="about-content slide-in-right delay-400">
                    <h2>About the Founder</h2>
                    <h3>Bridging the Gap in Cancer Care</h3>
                    <p>
                        Hi everyone, I'm <strong>Priyanka Joshi</strong>!
                    </p>
                    <p>
                        I'm a proud graduate of IIT Madras with a background in structuring roles across various banks – currently at JP Morgan, where I leverage my analytical skills for financial success. However, my passion lies beyond the boardroom.
                    </p>
                    <p>
                        I'm also the founder of <strong>Jarurat Care Foundation</strong>, an Indian NGO dedicated to empowering individuals and families battling cancer.
                        We believe knowledge is power in the fight against cancer. That's why Jarurat Care focuses on preventive awareness and caregiver mentorship.
                    </p>
                    <p>
                        Our mission is to create a supportive community – a network of cancer warriors, caregivers, and doctors – where everyone has seamless access to reliable cancer-related information and essential support.
                        Together, we can bridge the gap in cancer care and empower individuals to fight this disease with confidence.
                    </p>
                    <p className="signature">Let's fight cancer together!</p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
