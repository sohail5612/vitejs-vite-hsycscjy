import React, { useState, useEffect } from 'react';
import './ScientificCommittee.css';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

// Apne assets folder ke actual filenames use karna
import ahsanImage from '../assets/ahsan-mumtaz-rao.png';
import asmaAkramImage from '../assets/asma-akram.png';
import asmaRashidImage from '../assets/asma-rashid.png';

interface Member {
  name: string;
  designation: string;
  specialization: string[];
  image: string;
}

const members: Member[] = [
  {
    name: 'Ahsan Mumtaz Rao',
    designation: 'Consultant Breast and Oncoplastic Surgery',
    specialization: [
      'FRCS Breast Surgery (2021)',
      'PhD Surgery & Cancer (2018)',
      'MRCS (2012)',
      'MBBS (2009)',
    ],
    image: ahsanImage,
  },
  {
    name: 'Asma Akram',
    designation: 'Consultant Anaesthetist',
    specialization: [
      'FCAI (2018)',
      'FCPS Anaesthesiology (2013)',
      'MBBS (2007)',
    ],
    image: asmaAkramImage,
  },
  {
    name: 'Asma Rashid',
    designation: 'Consultant Clinical and Radiation Oncologist',
    specialization: ['FRCR (2022)', 'FCPS (2017)', 'UHS (2008)'],
    image: asmaRashidImage,
  },
];

const ScientificCommittee: React.FC = () => {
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

  // Infinite Slider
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
    <section className="scientific-section">
      <div className="scientific-container">
        {/* Header */}
        <div className="scientific-header">
          <div className="scientific-heading">
            <span className="scientific-label">
              <span></span>
              Scientific Committee
            </span>

            <h2>Guardians of scientific quality</h2>

            <p>
              The Scientific Committee leads peer review, abstract adjudication
              and the academic standards of the 2026 programme — ensuring every
              session is evidence-based, clinically relevant and fairly
              reviewed.
            </p>
          </div>

          <div className="scientific-badge">
            Scientific
            <br />
            Committee
          </div>
        </div>

        {/* Slider Controls */}
        <div className="scientific-controls">
          <div className="scientific-counter">
            <span>
              {String((activeIndex % members.length) + 1).padStart(2, '0')}
            </span>
            <i></i>
            <small>08</small>
          </div>

          <div className="scientific-arrows">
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
          className="scientific-slider"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="scientific-grid"
            style={{
              transform: `translateX(calc(${activeIndex} * (-100% - 48px) / 3))`,
              transition: animate ? 'transform 0.6s ease-in-out' : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {sliderMembers.map((member, index) => (
              <article
                className="scientific-card"
                key={`${member.name}-${index}`}
              >
                {/* Member Image */}
                <div className="scientific-image">
                  <img src={member.image} alt={member.name} />

                  <div className="scientific-image-overlay"></div>

                  <div className="scientific-member-icon">
                    <GraduationCap size={17} />
                  </div>

                  <span className="scientific-number">
                    {String((index % members.length) + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Member Details */}
                <div className="scientific-details">
                  <h3>{member.name}</h3>

                  <div className="scientific-designation">
                    {member.designation}
                  </div>

                  <div className="scientific-description">
                    <div className="scientific-info">
                      <span>Designation</span>
                      <p>{member.designation}</p>
                    </div>

                    <div className="scientific-info">
                      <span>Specialization</span>

                      <ul>
                        {member.specialization.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="scientific-pagination">
          <div className="scientific-dots">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={dot === activeIndex % 5 ? 'active' : ''}
              ></span>
            ))}
          </div>

          <p>Swipe or use the arrows to browse</p>
        </div>
      </div>
    </section>
  );
};

export default ScientificCommittee;
