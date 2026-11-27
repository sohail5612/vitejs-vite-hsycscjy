import React from 'react';
import './SymposiumOutcomes.css';

interface Outcome {
  category: string;
  value: string;
  subtitle: string;
  title: string;
  description: string;
}

const outcomes: Outcome[] = [
  {
    category: 'Academic',
    value: '3 days',
    subtitle: 'of scientific sessions',
    title: 'A Stronger Scientific Program',
    description:
      'A structured, peer-reviewed program gives clinicians and researchers a single platform to share findings and best practice.',
  },
  {
    category: 'Collaboration',
    value: '1 platform',
    subtitle: 'for cross-institution dialogue',
    title: 'New Research Partnerships',
    description:
      'Dedicated networking and collaboration sessions connect institutions, clinicians and industry partners around shared projects.',
  },
  {
    category: 'Education',
    value: 'World class',
    subtitle: 'faculty and speakers',
    title: 'Practical Clinical Learning',
    description:
      'World-class faculty translate the latest oncology evidence into practical guidance for daily care.',
  },
];

const SymposiumOutcomes: React.FC = () => {
  return (
    <section className="outcomes-section">
      <div className="outcomes-container">
        {/* Section Header */}
        <div className="outcomes-header">
          <span className="outcomes-dash"></span>

          <h2>Symposium Outcomes</h2>

          <p>What participants and partners gain from taking part.</p>
        </div>

        {/* Outcome Cards */}
        <div className="outcomes-grid">
          {outcomes.map((outcome) => (
            <div className="outcome-card" key={outcome.category}>
              <span className="outcome-category">{outcome.category}</span>

              <div className="outcome-stat">
                <h3>{outcome.value}</h3>
                <p>{outcome.subtitle}</p>
              </div>

              <h4>{outcome.title}</h4>

              <p className="outcome-description">{outcome.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SymposiumOutcomes;
