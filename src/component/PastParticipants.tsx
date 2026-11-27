import React from 'react';
import './PastParticipants.css';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  initials: string;
  designation: string;
  edition: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'The scientific level was exceptional, and the discussions carried on well beyond the sessions.',
    initials: 'CO',
    designation: 'Consultant Oncologist',
    edition: 'Attending delegate, 2024 edition',
  },
  {
    quote:
      'A rare meeting where clinical practice, research and genuine collaboration sit side by side.',
    initials: 'CR',
    designation: 'Clinical Research Fellow',
    edition: 'Attending delegate, 2024 edition',
  },
  {
    quote:
      'Beautifully organized from registration to close. I left with new collaborators and new ideas.',
    initials: 'SR',
    designation: 'Senior Registrar, Radiation Oncology',
    edition: 'Attending delegate, 2024 edition',
  },
  {
    quote:
      'The faculty were world-class and the programme was relevant to the realities of our practice.',
    initials: 'CH',
    designation: 'Consultant Haematologist',
    edition: 'Attending delegate, 2024 edition',
  },
];

const PastParticipants: React.FC = () => {
  return (
    <section className="past-participants-section">
      <div className="past-participants-container">
        {/* Section Heading */}
        <div className="past-participants-header">
          <span className="past-participants-dash"></span>

          <h2>What Past Participants Say</h2>
        </div>

        {/* Main Content */}
        <div className="testimonials-layout">
          {/* Rating Card */}
          <div className="rating-card">
            <h3>4.9</h3>

            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={20} fill="#FCD34D" color="#FCD34D" />
              ))}
            </div>

            <p>
              Based on 320+
              <br />
              delegate reviews
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="testimonials-grid">
            {testimonials.map((item, index) => (
              <article className="testimonial-card" key={index}>
                <Quote
                  className="testimonial-quote-icon"
                  size={32}
                  fill="#EA4335"
                />

                <blockquote>{item.quote}</blockquote>

                <div className="testimonial-author">
                  <div className="author-avatar">{item.initials}</div>

                  <div className="author-details">
                    <h3>{item.designation}</h3>
                    <p>{item.edition}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PastParticipants;
