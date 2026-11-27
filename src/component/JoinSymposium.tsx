import React from 'react';
import './JoinSymposium.css';

const JoinSymposium: React.FC = () => {
  return (
    <section className="join-symposium-section">
      <div className="join-symposium-overlay"></div>

      <div className="join-symposium-container">
        <h2>
          Join Us at Shaukat
          <br />
          Khanum Symposium 2026
        </h2>

        <p>
          Secure your place among leading oncology professionals in Lahore
          <br />
          and be part of the conversation shaping cancer care.
        </p>

        <div className="join-symposium-button-wrapper">
          <a href="#register" className="join-symposium-button">
            Register Now
          </a>
        </div>
      </div>

      <div className="join-symposium-circle"></div>
    </section>
  );
};

export default JoinSymposium;
