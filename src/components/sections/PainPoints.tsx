'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui';

interface PainPoint {
  question: string;
  explanation: string;
  icon: React.ReactNode;
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'w-5 h-5',
  'aria-hidden': true,
};

const painPoints: PainPoint[] = [
  {
    question: '¿Por qué no me llaman?',
    explanation: 'Tu CV puede estar siendo descartado por filtros automáticos antes de que alguien lo lea.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 5h18l-7 8v6l-4-2v-4z" />
      </svg>
    ),
  },
  {
    question: '¿Estoy aplicando a los puestos correctos?',
    explanation: 'Aplicar sin estrategia es gastar energía en lugares equivocados.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    question: '¿Mi LinkedIn trabaja para mí?',
    explanation: 'Los reclutadores revisan LinkedIn antes de contactarte. ¿Qué encuentran cuando buscan tu nombre?',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16" />
      </svg>
    ),
  },
  {
    question: '¿Cuánto debo pedir de salario?',
    explanation: 'Sin un número basado en datos, dejás dinero sobre la mesa desde el primer día.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v18M5 8h14M5 8l-2 6h4zM19 8l-2 6h4z" />
      </svg>
    ),
  },
];

/**
 * PainPoints — los dolores del candidato en tarjetas de vidrio claro con ícono.
 * 4 columnas en desktop, 2 en tablet, 1 en celular. Entran con stagger al viewport.
 */
export function PainPoints() {
  return (
    <section className="wash-light py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionLabel>¿Te suena familiar?</SectionLabel>
        <h2
          className="font-display font-bold text-[#0A0A0A] mt-3 mb-10"
          style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.035em', lineHeight: 1.04, maxWidth: '640px' }}
        >
          Las preguntas que no deberían quedarse sin respuesta.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.question}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 0.8, 0.24, 1] }}
              className="glass-light lift p-6 flex flex-col gap-3"
            >
              <span className="w-10 h-10 rounded-xl grid place-items-center text-accent" style={{ background: 'rgba(27,78,216,.09)' }}>
                {point.icon}
              </span>
              <p className="font-display font-semibold text-[18px] leading-snug text-[#0A0A0A]">{point.question}</p>
              <p className="font-body text-[14px] leading-relaxed text-g2">{point.explanation}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PainPoints;
