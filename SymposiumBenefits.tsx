import React from 'react';
import './SymposiumBenefits.css';

interface Benefit {
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
}

const benefits: Benefit[] = [
  {
    icon: '🎗️',
    title: 'Comprehensive Scientific Program',
    description:
      'Keynotes, plenary sessions and parallel tracks spanning the full spectrum of modern oncology.',
    featured: true,
  },
  {
    icon: '🗓️',
    title: 'Event Dates',
    description: 'Three days of sessions, workshops and networking in Lahore.',
  },
  {
    icon: '📍',
    title: 'Venue',
    description:
      'Hosted at the Shaukat Khanum Memorial Cancer Hospital and Research Centre, Lahore.',
  },
  {
    icon: '🌍',
    title: 'World-Class Faculty',
    description:
      'Leading oncologists and researchers from Pakistan and abroad share frontline practice.',
  },
  {
    icon: '🤝',
    title: 'Networking & Collaboration',
    description:
      'Structured sessions for researchers, clinicians and industry partners to connect and build partnerships.',
  },
  {
    icon: '🔬',
    title: 'Research & Innovation',
    description:
      'Abstract presentations and discussions on the latest advances in cancer care and diagnostics.',
  },
];

const SymposiumBenefits: React.FC = () => {
  return (
    <section className="benefits-section">
      <div className="benefits-container">
        <div className="benefits-header">
          <span className="benefits-dash"></span>

          <h2>Symposium Benefits</h2>

          <p>
            Everything you need to plan your participation in the 2026
            symposium.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div
              className={`benefit-card ${
                benefit.featured ? 'featured-card' : ''
              } benefit-card-${index + 1}`}
              key={benefit.title}
            >
              <div className="benefit-icon">{benefit.icon}</div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SymposiumBenefits;
