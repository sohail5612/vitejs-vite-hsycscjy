import React from 'react';
import './ProgrammeOverview.css';
import { CalendarDays, MapPin } from 'lucide-react';

interface Programme {
  number: string;
  title: string;
  date: string;
  location: string;
  description: string;
  sessions: string[];
}

const programmes: Programme[] = [
  {
    number: '01',
    title: 'Pre-Symposium Workshops',
    date: 'Thursday, 5 November 2026',
    location: 'SKMCH&RC, Lahore',
    description:
      'Four practical workshops across Classroom A&B and the Begum Mir Building conference room.',
    sessions: [
      '04:00 – 07:30 · Point of Care Ultrasound in the Modern Era of Medicine',
      '04:00 – 07:30 · Nuclear Medicine in Paediatric Oncology',
      '08:00 – 12:00 · Monitoring Cancer Care Through Quality Indicators',
      '08:00 – 12:00 · Hands-On Training on Breast Biopsy and Marker Placement',
    ],
  },
  {
    number: '02',
    title: 'Symposium Day One',
    date: 'Friday, 6 November 2026',
    location: 'PC Hotel, Lahore',
    description:
      'Three parallel halls open the main programme, from oncological nursing to immuno-oncology.',
    sessions: [
      '04:00 – 07:30 · Point of Care Ultrasound in the Modern Era of Medicine',
      '04:00 – 07:30 · Nuclear Medicine in Paediatric Oncology',
      '08:00 – 12:00 · Monitoring Cancer Care Through Quality Indicators',
      '08:00 – 12:00 · Hands-On Training on Breast Biopsy and Marker Placement',
    ],
  },
  {
    number: '03',
    title: 'Symposium Day Two',
    date: 'Saturday, 7 November 2026',
    location: 'PC Hotel, Lahore',
    description:
      'Disease-site sessions across head and neck, gastrointestinal and paediatric oncology, closing with the plenary.',
    sessions: [
      '04:00 – 07:30 · Point of Care Ultrasound in the Modern Era of Medicine',
      '04:00 – 07:30 · Nuclear Medicine in Paediatric Oncology',
      '08:00 – 12:00 · Monitoring Cancer Care Through Quality Indicators',
      '08:00 – 12:00 · Hands-On Training on Breast Biopsy and Marker Placement',
    ],
  },
];

const ProgrammeOverview: React.FC = () => {
  console.log(programmes.map((item) => item.title));
  return (
    <section className="programme-section">
      <div className="programme-container">
        <div className="programme-header">
          <div className="programme-heading">
            <span className="section-label">
              <span></span>
              Programme overview
            </span>

            <h2>Program at a Glance</h2>

            <p>
              Five days in Lahore: pre-symposium workshops at Shaukat Khanum,
              then three days of scientific sessions at PC Hotel. Here is the
              confirmed structure of the 25th Shaukat Khanum Cancer Symposium.
            </p>
          </div>

          <div className="programme-arrows">
            <button disabled aria-label="Previous programme">
              ←
            </button>
            <button aria-label="Next programme">→</button>
          </div>
        </div>

        <div className="programme-cards">
          {programmes.map((programme) => (
            <div className="programme-card" key={programme.number}>
              <div className="card-top">
                <div className="card-icon">
                  <CalendarDays size={21} />
                </div>
                <span className="card-number">{programme.number}</span>
              </div>

              <h3>{programme.title}</h3>

              <div className="card-date">
                <CalendarDays size={14} />
                <span>{programme.date}</span>
              </div>

              <div className="card-location">
                <MapPin size={14} />
                <span>{programme.location}</span>
              </div>

              <p className="card-description">{programme.description}</p>

              <ul className="session-list">
                {programme.sessions.map((session, index) => (
                  <li key={index}>{session}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgrammeOverview;
