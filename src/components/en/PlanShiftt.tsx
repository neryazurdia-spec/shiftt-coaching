'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DotTexture, SectionLabel, Button } from '@/components/ui';

interface Service {
  title: string;
  description?: string;
}

const services: Service[] = [
  {
    title: 'Resume review and rebuild in ATS format',
    description: 'Applicant Tracking System · keyword targeting',
  },
  {
    title: 'Personal brand research, analysis and diagnosis',
  },
  {
    title: 'LinkedIn diagnosis and tune-up',
    description: 'Using the Social Selling Index (SSI)',
  },
  {
    title: 'Career direction',
    description: 'Which roles should you apply to? How do you switch industries? What’s missing to get where you want?',
  },
  {
    title: 'Custom LinkedIn banner',
    description: 'Designed from a short questionnaire about your goals',
  },
  {
    title: 'Personal report with a 3-month action plan',
    description: 'Strategies to raise your chances of getting hired',
  },
];

const questions = [
  'What is your LinkedIn’s objective score?',
  'Are you applying to the right roles?',
  'Are you making the most of your network?',
  'What are you putting on your resume?',
];

const tags = ['One 1:1 session', '70 minutes', 'Online'] as const;

/** Bonus included for Hotmart buyers. */
const bonusItems = ['Personal budget build'] as const;

const PRICE = 31;

/**
 * PlanShiftt — paquete principal presentado como "despiece": precio grande a la izquierda
 * y, a la derecha, una tarjeta de vidrio con cada entregable y los bonos con su precio tachado.
 */
export function PlanShiftt() {
  return (
    <section id="plan">
      <DotTexture glowPosition="top-left" className="py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}
          className="max-w-[1200px] mx-auto px-6 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start"
        >
          {/* Columna izquierda: precio */}
          <div>
            <SectionLabel light>Main package</SectionLabel>
            <h2
              className="font-display font-bold text-white mt-2"
              style={{ fontSize: 'clamp(40px, 5vw, 52px)', letterSpacing: '-0.035em', marginBottom: '16px' }}
            >
              Plan SHIFTT
            </h2>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="font-body font-medium text-[13px] text-[#D1D5DB] rounded-full px-3 py-1.5"
                  style={{ border: '1px solid rgba(255,255,255,0.14)' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p
              className="font-display font-bold text-white tabular-nums mt-7 mb-2"
              style={{ fontSize: 'clamp(84px, 11vw, 128px)', letterSpacing: '-0.06em', lineHeight: 0.9 }}
            >
              <span className="text-g1 align-[0.95em] mr-1.5" style={{ fontSize: '0.32em', letterSpacing: 0 }}>
                US$
              </span>
              {PRICE}
            </p>
            <p className="font-body text-[15px] text-[#B3B8C2] max-w-[36ch] mb-7">
              The complete package in one 70-minute session, with a personal budget build as a bonus.
            </p>

            <Button variant="primary" href="https://calendar.app.google/4Be7DMWFuFzKJqDv7" target="_blank">
              Book a discovery call <span aria-hidden="true">→</span>
            </Button>

            <div className="glass mt-8 px-6 py-5">
              <p className="font-body font-semibold text-[13px] text-g1 mb-2">In the session we answer</p>
              {questions.map((q) => (
                <p key={q} className="font-body text-[14px] leading-7 text-[#B3B8C2]">
                  — {q}
                </p>
              ))}
            </div>
          </div>

          {/* Columna derecha: despiece */}
          <div className="glass px-6 pt-2 pb-5" aria-label="What the SHIFTT Plan includes">
            <p className="font-body font-semibold text-[13px] text-g1 mt-4 mb-1">What the SHIFTT Plan includes</p>
            {services.map((s) => (
              <div
                key={s.title}
                className="grid gap-3 py-3 items-baseline"
                style={{ gridTemplateColumns: '18px minmax(0,1fr) auto', borderBottom: '1px solid rgba(255,255,255,.08)' }}
              >
                <span className="font-display font-bold text-[17px] text-sky" aria-hidden="true">
                  /
                </span>
                <span className="font-body text-[15px] text-white">
                  {s.title}
                  {s.description && <span className="block text-[13px] text-g1 mt-0.5">{s.description}</span>}
                </span>
                <span className="font-body text-[13px] text-[#B3B8C2] whitespace-nowrap">Included</span>
              </div>
            ))}

            <p className="font-body font-semibold text-[13px] text-g1 mt-5 mb-1">
              Bonus
            </p>
            {bonusItems.map((b) => (
              <div
                key={b}
                className="grid gap-3 py-3 items-baseline"
                style={{ gridTemplateColumns: '18px minmax(0,1fr) auto', borderBottom: '1px solid rgba(255,255,255,.08)' }}
              >
                <span className="font-display font-bold text-[17px] text-sky" aria-hidden="true">
                  /
                </span>
                <span className="font-body text-[15px] text-white">{b}</span>
                <span className="font-body text-[13px] whitespace-nowrap font-semibold" style={{ color: '#7FE0B0' }}>
                  Bonus
                </span>
              </div>
            ))}

            <div className="flex justify-between items-baseline gap-3 pt-4 font-display font-semibold text-white">
              <span className="text-[15px]">You pay</span>
              <span className="text-[26px] tracking-[-0.02em] tabular-nums">US${PRICE}</span>
            </div>
          </div>
        </motion.div>
      </DotTexture>
    </section>
  );
}

export default PlanShiftt;
