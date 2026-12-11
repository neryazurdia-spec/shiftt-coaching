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
    title: 'Revisión y reestructuración de CV a formato ATS',
    description: 'Applicant Tracking System · redirección de keywords',
  },
  {
    title: 'Prospección, análisis y diagnóstico de marca personal',
  },
  {
    title: 'Diagnóstico y reajuste de LinkedIn',
    description: 'Mediante Social Selling Index (SSI)',
  },
  {
    title: 'Orientación de carrera',
    description: '¿A qué puestos aplicar? ¿Cómo dar el salto de industria? ¿Qué te falta para llegar donde quieres?',
  },
  {
    title: 'Informe personal con plan de acción de 3 meses',
    description: 'Estrategias para aumentar tus probabilidades de contratación',
  },
];

const questions = [
  '¿Qué puntuación objetiva tiene tu LinkedIn?',
  '¿Estás aplicando a los puestos correctos?',
  '¿Estás aprovechando tu red de contactos?',
  '¿Qué información estás colocando en tu CV?',
];

const tags = ['1 sesión 1:1', '70 minutos', 'Virtual'] as const;

/** Bonos de la oferta de lanzamiento, con el precio que tienen como servicio complementario. */
const bonusItems = [
  { label: 'Elaboración de presupuesto personal', value: 50 },
  { label: 'Header personalizado de LinkedIn', value: 50 },
] as const;

const PRICE = 150;
const BONUS_VALUE = bonusItems.reduce((sum, b) => sum + b.value, 0);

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
            <SectionLabel light>Paquete principal</SectionLabel>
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
                Q
              </span>
              {PRICE}
            </p>
            <p className="font-body text-[15px] text-[#B3B8C2] max-w-[36ch] mb-7">
              Paquete completo. Incluye dos extras que por separado cuestan Q{BONUS_VALUE}.
            </p>

            <Button variant="primary" href="https://calendar.app.google/4Be7DMWFuFzKJqDv7" target="_blank">
              Agendar discovery call <span aria-hidden="true">→</span>
            </Button>

            <div className="glass mt-8 px-6 py-5">
              <p className="font-body font-semibold text-[13px] text-g1 mb-2">Durante la sesión responderemos</p>
              {questions.map((q) => (
                <p key={q} className="font-body text-[14px] leading-7 text-[#B3B8C2]">
                  — {q}
                </p>
              ))}
            </div>
          </div>

          {/* Columna derecha: despiece */}
          <div className="glass px-6 pt-2 pb-5" aria-label="Despiece del Plan SHIFTT">
            <p className="font-body font-semibold text-[13px] text-g1 mt-4 mb-1">Despiece del Plan SHIFTT</p>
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
                <span className="font-body text-[13px] text-[#B3B8C2] whitespace-nowrap">Incluido</span>
              </div>
            ))}

            <p className="font-body font-semibold text-[13px] text-g1 mt-5 mb-1">
              Oferta de lanzamiento · primeros 12 cupos, sujeta a disponibilidad
            </p>
            {bonusItems.map((b) => (
              <div
                key={b.label}
                className="grid gap-3 py-3 items-baseline"
                style={{ gridTemplateColumns: '18px minmax(0,1fr) auto', borderBottom: '1px solid rgba(255,255,255,.08)' }}
              >
                <span className="font-display font-bold text-[17px] text-sky" aria-hidden="true">
                  /
                </span>
                <span className="font-body text-[15px] text-white">{b.label}</span>
                <span className="font-body text-[13px] whitespace-nowrap">
                  <s className="text-g1">Q{b.value}</s>
                  <b className="ml-1.5 font-semibold" style={{ color: '#7FE0B0' }}>
                    Q0
                  </b>
                </span>
              </div>
            ))}

            <div className="flex justify-between items-baseline gap-3 pt-4 font-display font-semibold text-white">
              <span className="text-[15px]">Pagás</span>
              <span className="text-[26px] tracking-[-0.02em] tabular-nums">Q{PRICE}</span>
            </div>
          </div>
        </motion.div>
      </DotTexture>
    </section>
  );
}

export default PlanShiftt;
