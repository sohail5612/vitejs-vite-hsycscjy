import React from 'react';
import './GetInTouch.css';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  MessageSquare,
} from 'lucide-react';

const GetInTouch: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert('Thank you! Your message is ready to be submitted.');
  };

  return (
    <section className="get-in-touch-section">
      <div className="contact-container">
        {/* Left Contact Information */}
        <div className="contact-left">
          <div className="contact-heading">
            <span className="contact-label">
              <span></span>
              Contact Us
            </span>

            <h2>Get in Touch</h2>

            <p>
              Whether you are registering a delegate, submitting an abstract or
              exploring a partnership, the Shaukat Khanum Symposium 2026 team is
              here to help. Reach out and we will respond within two working
              days.
            </p>
          </div>

          {/* Contact Details */}
          <div className="contact-info-list">
            {/* Email */}
            <a href="mailto:symposium@skm.org.pk" className="contact-info-card">
              <div className="contact-info-icon">
                <Mail size={19} />
              </div>

              <div className="contact-info-text">
                <span>Email the secretariat</span>
                <h3>symposium@skm.org.pk</h3>
                <p>Registration, abstracts and programme enquiries</p>
              </div>

              <ArrowUpRight className="contact-arrow" size={17} />
            </a>

            {/* Phone */}
            <a href="tel:+924235905000" className="contact-info-card">
              <div className="contact-info-icon">
                <Phone size={19} />
              </div>

              <div className="contact-info-text">
                <span>Call the symposium team</span>
                <h3>(042) 3590 5000</h3>
                <p>Monday to Saturday, 9:00 am – 5:00 pm</p>
              </div>

              <ArrowUpRight className="contact-arrow" size={17} />
            </a>

            {/* Location */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Shaukat+Khanum+Memorial+Cancer+Hospital+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-info-icon">
                <MapPin size={19} />
              </div>

              <div className="contact-info-text">
                <span>Visit the venue</span>
                <h3>
                  Shaukat Khanum Memorial Cancer Hospital and Research Centre
                </h3>
                <p>Lahore, Punjab, Pakistan</p>
              </div>

              <ArrowUpRight className="contact-arrow" size={17} />
            </a>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="contact-form-card">
          {/* Form Heading */}
          <div className="contact-form-header">
            <div>
              <h3>Send us a message</h3>
              <p>Fields marked * are required.</p>
            </div>

            <div className="contact-form-heading-icon">
              <MessageSquare size={18} />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="contact-form">
            {/* Name and Email */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Full name *</label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Dr. Ayesha Khan"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email address *</label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="you@hospital.org"
                  required
                />
              </div>
            </div>

            {/* Phone and Subject */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-phone">Phone number</label>

                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  placeholder="+92 300 0000000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject *</label>

                <select
                  id="contact-subject"
                  name="subject"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Registration, abstracts or sponsorship
                  </option>
                  <option value="Registration">Registration</option>
                  <option value="Abstracts">Abstracts</option>
                  <option value="Sponsorship">Sponsorship</option>
                  <option value="Programme Enquiries">
                    Programme Enquiries
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="contact-message">Message *</label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us how the symposium team can help you."
                required
              />
            </div>

            {/* Submit Button */}
            <button type="submit" className="contact-submit-btn">
              Send Message
              <Send size={16} />
            </button>

            {/* Privacy Note */}
            <p className="contact-privacy">
              Your details are shared only with the symposium secretariat and
              are never used for unrelated communication.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
