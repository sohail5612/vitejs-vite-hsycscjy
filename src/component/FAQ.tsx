import React, { useState } from 'react';
import './FAQ.css';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Who can attend the Shaukat Khanum Symposium 2026?',
    answer:
      'The symposium welcomes oncologists, physicians, surgeons, researchers, nurses, allied health professionals, medical students and industry partners.',
  },
  {
    question: 'How do I register and what are the fees?',
    answer:
      'You can register through the official symposium registration portal. Please visit the registration section for available categories and fee details.',
  },
  {
    question: 'Will participants receive a certificate?',
    answer:
      'Participants can refer to the official symposium registration information for details about attendance certificates.',
  },
  {
    question: 'Is there an abstract submission process?',
    answer:
      'Yes. Researchers and healthcare professionals can submit abstracts for scientific review. Please check the official symposium announcements for submission guidelines and deadlines.',
  },
  {
    question: 'Can I sponsor or partner with the symposium?',
    answer:
      'Yes. Organizations interested in sponsorship and partnership opportunities can contact the symposium organizing team for further information.',
  },
  {
    question: 'Where exactly is the venue in Lahore?',
    answer:
      'Pre-symposium workshops will take place at Shaukat Khanum Memorial Cancer Hospital and Research Centre, Lahore. The main symposium sessions will be held at PC Hotel, Lahore.',
  },
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Left Heading */}
        <div className="faq-heading">
          <span className="faq-dash"></span>

          <h2>
            Frequently
            <br />
            Asked Questions
          </h2>
        </div>

        {/* Right Accordion */}
        <div className="faq-accordion">
          {faqItems.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? 'faq-active' : ''
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? (
                    <Minus size={20} />
                  ) : (
                    <Plus size={20} />
                  )}
                </span>
              </button>

              <div
                className={`faq-answer ${activeIndex === index ? 'show' : ''}`}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
