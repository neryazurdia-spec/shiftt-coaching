'use client';

import React, { useState, useEffect } from 'react';
import { SectionLabel } from '@/components/ui';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is an ATS-friendly resume?',
    answer:
      'An ATS (Applicant Tracking System) is the software companies use to filter resumes automatically before a human sees them. An ATS-friendly resume is built to pass that filter: no columns, no icons, and the exact keywords from the role. If your resume doesn’t pass, nobody reads it, however good your experience is.',
  },
  {
    question: 'I’ve applied to many jobs with no reply. Why isn’t anyone calling?',
    answer:
      'There are three common causes: your resume doesn’t pass the automated filters, you’re applying to roles where your profile doesn’t match what they want, or your online presence doesn’t back up your resume. On the discovery call we find which one is yours and build a concrete action plan.',
  },
  {
    question: 'How do I know if the problem is my resume, my LinkedIn or the roles I apply to?',
    answer:
      'All three are part of one system. If you get LinkedIn views but few messages, it’s your profile. If you apply directly and hear nothing, your resume isn’t passing the ATS. If you get interviews but no offers, it’s your preparation. On the discovery call we pinpoint exactly where it breaks.',
  },
  {
    question: 'How is SHIFTT Coaching different from other career coaches?',
    answer:
      'An INCAE Business School method applied to Latin American job markets. We don’t sell motivation: we start with a structured self-assessment to point your resume and personal brand where you actually want to go. Then we deliver an ATS-optimized resume, a LinkedIn profile with a measured Social Selling Index and a 3-month action plan. All backed by data, not gut feeling.',
  },
  {
    question: 'How does it work, from booking to getting my plan?',
    answer:
      'First, a free 30-minute discovery call to understand your situation. If it’s a fit, we book your 70-minute SHIFTT Plan session: resume analysis, LinkedIn SSI and career direction. Then we send your personal report with a 3-month action plan. All within 2 weeks.',
  },
];

/** FAQ accordion with typewriter animation for SHIFTT Coaching. */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [displayedText, setDisplayedText] = useState('');

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
    setDisplayedText('');
  };

  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (openIndex === null) {
      setDisplayedText('');
      setTyping(false);
      return;
    }

    const fullText = faqs[openIndex].answer;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(fullText);
      return;
    }

    let i = 0;
    setDisplayedText('');
    setTyping(true);

    const interval = setInterval(() => {
      i++;
      setDisplayedText(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [openIndex]);

  return (
    <section id="faq" className="wash-light py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionLabel>Your questions, answered</SectionLabel>
        <h2
          className="font-display font-bold text-[#0A0A0A] mt-3 mb-10 text-[32px] md:text-[48px]"
          style={{ letterSpacing: '-0.035em' }}
        >
          Frequently asked questions
        </h2>

        <div className="glass-light px-6 max-w-[860px]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                style={{ borderTop: index > 0 ? '1px solid rgba(10,10,10,0.07)' : undefined }}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                  className="flex justify-between items-center gap-4 w-full min-h-[56px] py-5 text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span
                    className="font-display font-semibold text-[#0A0A0A]"
                    style={{ fontSize: '17px', lineHeight: 1.3 }}
                  >
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex-none w-8 h-8 rounded-[10px] grid place-items-center text-accent text-lg transition-transform duration-[400ms] ease-soft"
                    style={{ background: 'rgba(27,78,216,0.09)', transform: isOpen ? 'rotate(45deg)' : 'none' }}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-${index}`}
                  className={`grid transition-all duration-[400ms] ease-soft${
                    isOpen ? ' grid-rows-[1fr] opacity-100' : ' grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`font-body pb-5${isOpen && typing ? ' type-cursor' : ''}`}
                      style={{ fontSize: '15px', color: '#5B6472', lineHeight: 1.7 }}
                    >
                      {isOpen ? displayedText : ''}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
