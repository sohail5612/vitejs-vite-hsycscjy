import React from 'react';
import './RegisterYourInterest.css';
import { Phone, ArrowRight } from 'lucide-react';

const RegisterYourInterest: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Your registration request has been submitted!');
  };

  return (
    <section className="interest-section">
      <div className="interest-container">
        {/* Left Content */}
        <div className="interest-content">
          <span className="interest-dash"></span>

          <h2>Register Your Interest</h2>

          <p className="interest-description">
            Reserve your place at the Shaukat Khanum Symposium 2026. Our
            secretariat will confirm your registration details by email.
          </p>

          <a href="tel:+924235905000" className="interest-phone">
            <Phone size={20} />
            <span>+92 42 3590 5000</span>
          </a>

          <p className="interest-note">
            Registration is confirmed by the symposium secretariat. Your details
            are used only for event communication.
          </p>
        </div>

        {/* Right Registration Form */}
        <div className="interest-form-card">
          <form onSubmit={handleSubmit}>
            <div className="interest-field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                type="text"
                placeholder="Dr. Ayesha Khan"
                required
              />
            </div>

            <div className="interest-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@hospital.org"
                required
              />
            </div>

            <div className="interest-field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                placeholder="+92 42 3590 5000"
                required
              />
            </div>

            <div className="interest-field">
              <label htmlFor="institution">Institution</label>
              <input
                id="institution"
                type="text"
                placeholder="Hospital or university"
                required
              />
            </div>

            <div className="interest-field">
              <label htmlFor="category">Registration category</label>
              <select id="category" required defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                <option value="delegate">Delegate</option>
                <option value="speaker">Speaker</option>
                <option value="sponsor">Sponsor</option>
                <option value="other">Other</option>
              </select>
            </div>

            <button type="submit" className="interest-submit">
              Submit Registration
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegisterYourInterest;
