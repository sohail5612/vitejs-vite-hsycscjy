import React, { useState, useEffect } from 'react';
import './OrganizingCommittee.css';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

// Apne assets ke actual filenames use karna
import amerImage from '../assets/amer-rehman-farooqi.png';
import alinaImage from '../assets/alina-sadaf.png';
import asifImage from '../assets/asif-loya.png';

interface Member {
  name: string;
  role: string;
  designation: string;
  image: string;
  specialization: string[];
}

const members: Member[] = [
  {
    name: 'Amer Rehman Farooqi',
    role: 'Chair',
    designation: 'Medical Director',
    image: amerImage,
    specialization: [
      'CCT (Internal Medicine) (UK) (2018)',
      'CCT (Gastroenterology) (UK) (2018)',
      'Gastroenterology Specialty Certificate Examination (UK) (2013)',
      'MRCP (UK) (2010)',
      'ST Petersburg Paediatrics Medical Academy Russian Federation (2000)',
    ],
  },
  {
    name: 'Alina Sadaf',
    role: 'Co-Chair',
    designation: 'Consultant Paediatric Oncology',
    image: alinaImage,
    specialization: [
      'Fellowship in Paediatric Hematology and Oncology (USA) (2021)',
      'Diplomate American Board of Pediatrics (USA) (2018)',
      'The Aga Khan University Medical College, Pakistan (2013)',
    ],
  },
  {
    name: 'Asif Loya',
    role: 'Co-Chair',
    designation: 'Consultant Breast and Oncoplastic Surgery',
    image: asifImage,
    specialization: [],
  },
];

const OrganizingCommittee: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animate, setAnimate] = useState(true);

  const sliderMembers = [...members, ...members];

  // Automatic Slider
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Infinite Slider Reset
  const handleTransitionEnd = () => {
    if (activeIndex >= members.length) {
      setAnimate(false);
      setActiveIndex(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
        });
      });
    }
  };

  // Next Button
  const nextMember = () => {
    setAnimate(true);
    setActiveIndex((prev) => prev + 1);
  };

  // Previous Button
  const previousMember = () => {
    if (activeIndex === 0) {
      setAnimate(false);
      setActiveIndex(members.length);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          setActiveIndex(members.length - 1);
        });
      });
    } else {
      setActiveIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="organizing-section">
      <div className="organizing-container">
        {/* Header */}
        <div className="organizing-header">
          <div className="organizing-heading">
            <span className="organizing-label">
              <span></span>
              Organizing Committee
            </span>

            <h2>
              The team delivering
              <br />
              Symposium 2026
            </h2>

            <p>
              Eight offices coordinate the academic programme, delegate
              services, partnerships and venue operations for the 2026
              symposium.
            </p>
          </div>

          <div className="organizing-badge">
            Organizing
            <br />
            offices
          </div>
        </div>

        {/* Slider Controls */}
        <div className="organizing-controls">
          <div className="organizing-counter">
            <span>
              {String((activeIndex % members.length) + 1).padStart(2, '0')}
            </span>
            <i></i>
            <small>08</small>
          </div>

          <div className="organizing-arrows">
            <button onClick={previousMember} aria-label="Previous member">
              <ChevronLeft size={20} />
            </button>

            <button onClick={nextMember} aria-label="Next member">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Automatic Carousel */}
        <div
          className="organizing-slider"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="organizing-grid"
            style={{
              transform: `translateX(calc(${activeIndex} * (-100% - 48px) / 3))`,
              transition: animate ? 'transform 0.6s ease-in-out' : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {sliderMembers.map((member, index) => (
              <article
                className="organizing-card"
                key={`${member.name}-${index}`}
              >
                {/* Member Image */}
                <div className="member-image">
                  <img src={member.image} alt={member.name} />

                  <div className="member-image-overlay"></div>

                  <div className="member-icon">
                    <GraduationCap size={17} />
                  </div>

                  <span className="member-number">
                    {String((index % members.length) + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Member Details */}
                <div className="member-details">
                  <h3>{member.name}</h3>

                  <span className="member-role">{member.role}</span>

                  <div className="member-description">
                    <div className="member-info">
                      <span>Designation</span>
                      <p>{member.designation}</p>
                    </div>

                    <div className="member-info">
                      <span>Specialization</span>

                      {member.specialization.length > 0 ? (
                        <ul>
                          {member.specialization.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>Details to be added.</p>
                      )}
                    </div>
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

export default OrganizingCommittee;
