import React from 'react';
import './AboutSymposium.css';
import aboutImage from '../assets/about-symposium.jpg';

const AboutSymposium: React.FC = () => {
  return (
    <section className="about-symposium-section">
      <div className="about-symposium-container">
        {/* Left Image */}
        <div className="about-symposium-image">
          <img src={aboutImage} alt="Shaukat Khanum Symposium 2026" />
        </div>

        {/* Right Content */}
        <div className="about-symposium-content">
          <span className="about-symposium-dash"></span>

          <h2>About the Symposium</h2>

          <p>
            The Shaukat Khanum Symposium 2026 brings oncologists, researchers,
            clinicians and academic leaders together in Lahore for a focused
            exchange on the science and practice of cancer care. Across plenary
            lectures, scientific sessions and open discussion, the programme is
            built to share evidence, strengthen collaboration and translate new
            knowledge into better outcomes for patients. It is a meeting for
            healthcare professionals who want rigorous science, practical
            insight and meaningful connections with peers from across the region
            and beyond.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSymposium;
