import React from 'react';
import './WhyAttend.css';
import { Check } from 'lucide-react';
import firstImage from '../assets/WhyAttend-1.png';
import secondImage from '../assets/WhyAttend-2.png';
import thirdImage from '../assets/WhyAttend-3.png';
const WhyAttend: React.FC = () => {
  const firstPoints = [
    'Keynote and plenary lectures',
    'Case-based panel discussions',
    'Evidence-driven sessions',
  ];

  const secondPoints = [
    'Abstract presentations',
    'Interactive Q&A',
    'Cross-institution dialogue',
  ];
  const thirdPoints = [
    'Dedicated networking breakss',
    'Faculty meet-and-greet',
    'Partner exhibition',
  ];

  return (
    <section className="why-attend-section">
      <div className="why-attend-container">
        {/* Section Header */}
        <div className="why-attend-header">
          <span className="why-attend-dash"></span>

          <h2>Why Attend the Symposium</h2>

          <p>
            A prestigious academic gathering built around evidence, education
            and collaboration.
          </p>
        </div>

        {/* First Row */}
        <div className="why-attend-row">
          <div className="why-attend-image image-one">
            <img src={firstImage} alt="Scientific Conference" />
          </div>

          <div className="why-attend-content">
            <span className="why-attend-dash"></span>

            <h3>Learn From Leading Oncology Minds</h3>

            <p>
              Sessions are led by respected faculty in medical, surgical and
              radiation oncology, with practical takeaways for everyday
              practice.
            </p>

            <ul>
              {firstPoints.map((point) => (
                <li key={point}>
                  <span className="check-icon">
                    <Check size={14} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Second Row */}
        <div className="why-attend-row reverse-row">
          <div className="why-attend-content">
            <span className="why-attend-dash"></span>

            <h3>Share and Discuss Research</h3>

            <p>
              Present your work, engage with peers and explore new
              collaborations across institutions and disciplines.
            </p>

            <ul>
              {secondPoints.map((point) => (
                <li key={point}>
                  <span className="check-icon">
                    <Check size={14} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="why-attend-image image-one">
            <img src={secondImage} alt="Scientific Conference" />
          </div>
        </div>
        <div className="why-attend-row">
          <div className="why-attend-image image-one">
            <img src={thirdImage} alt="Scientific Conference" />
          </div>

          <div className="why-attend-content">
            <span className="why-attend-dash"></span>

            <h3>Learn From Leading Oncology Minds</h3>

            <p>
              Sessions are led by respected faculty in medical, surgical and
              radiation oncology, with practical takeaways for everyday
              practice.
            </p>

            <ul>
              {thirdPoints.map((point) => (
                <li key={point}>
                  <span className="check-icon">
                    <Check size={14} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAttend;
