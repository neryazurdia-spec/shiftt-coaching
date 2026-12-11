'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DotTexture, SectionLabel, Button } from '@/components/ui';

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: 'easeOut' as const },
  };
}

/** Bloques del diagnóstico SHIFTT, con valores de un perfil de ejemplo. */
const BLOCKS = [
  { label: 'CV formato ATS', value: 82 },
  { label: 'LinkedIn (SSI)', value: 64 },
  { label: 'Marca personal', value: 58 },
  { label: 'Puestos objetivo', value: 71 },
  { label: 'Estrategia salarial', value: 49 },
] as const;

const ATS_SCORE = 78;
const CIRC = 2 * Math.PI * 50;

/** Tarjeta de vidrio con el diagnóstico de 5 bloques; el medidor se llena una vez al cargar. */
function DiagnosticCard() {
  const reduce = useReducedMotion();
  const [score, setScore] = useState(reduce ? ATS_SCORE : 0);

  useEffect(() => {
    if (reduce) {
      setScore(ATS_SCORE);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / 1400, 1);
      setScore(Math.round(ATS_SCORE * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <div className="glass p-6" aria-label="Vista de ejemplo del diagnóstico SHIFTT">
      <div className="flex justify-between items-baseline gap-3">
        <p className="font-display font-semibold text-[15px] text-white">Tu diagnóstico en 5 bloques</p>
        <p className="font-body text-xs text-g1">Perfil de ejemplo</p>
      </div>

      <div className="flex items-center gap-5 my-5">
        <svg viewBox="0 0 120 120" className="w-[108px] h-[108px] flex-none" aria-hidden="true">
          <defs>
            <linearGradient id="ats-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#1B4ED8" />
              <stop offset="1" stopColor="#7C9BF5" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="url(#ats-grad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - score / 100)}
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div>
          <p className="font-display font-bold text-[44px] leading-none tracking-[-0.03em] text-white tabular-nums">
            {score}%
          </p>
          <p className="font-body text-[13px] text-[#B3B8C2] mt-1">Lectura del CV por filtros ATS</p>
        </div>
      </div>

      {BLOCKS.map((b) => (
        <div
          key={b.label}
          className="grid items-center gap-3 py-2.5 text-[13px] text-[#D1D5DB]"
          style={{ gridTemplateColumns: 'minmax(0,1fr) 90px 30px', borderTop: '1px solid rgba(255,255,255,.08)' }}
        >
          <span>{b.label}</span>
          <span className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,.1)' }}>
            <span
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ width: `${b.value}%`, background: 'linear-gradient(90deg,#1B4ED8,#7C9BF5)' }}
            />
          </span>
          <span className="text-right text-white tabular-nums">{b.value}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Hero — portada de SHIFTT Coaching: titular en dos tonos, subtítulo, CTA
 * y la tarjeta de vidrio con el diagnóstico de 5 bloques.
 */
export function Hero() {
  return (
    <DotTexture glowPosition="top-right" className="relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-20 md:pt-40 md:pb-28 grid gap-12 md:grid-cols-[1.1fr_0.9fr] items-center">
        <div>
          <motion.div {...fadeUp(0.1)}>
            <SectionLabel light>Coaching de carrera y marca personal</SectionLabel>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-display font-bold text-white mt-4"
            style={{ fontSize: 'clamp(46px, 7.4vw, 84px)', letterSpacing: '-0.045em', lineHeight: 0.94 }}
          >
            De invisible
            <span className="block" style={{ color: '#8B93A1' }}>
              a entrevistable.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.4)}
            className="font-body text-[17px] leading-relaxed text-[#B3B8C2] max-w-[46ch] mt-6 mb-8"
          >
            Coaching de carrera y posicionamiento de marca personal para profesionales que desean sobresalir
            dentro de un sector.
          </motion.p>

          <motion.div {...fadeUp(0.5)}>
            <Button
              variant="primary"
              href="https://calendar.app.google/4Be7DMWFuFzKJqDv7"
              target="_blank"
              className="px-7 py-4 text-[15px]"
            >
              Agendar discovery call gratuita <span aria-hidden="true">→</span>
            </Button>
          </motion.div>

          <motion.p {...fadeUp(0.6)} className="font-body text-[13px] text-g1 mt-4 flex flex-wrap gap-4">
            <span>
              <span className="text-white font-medium">30 minutos</span> · Sin compromiso
            </span>
            <span>Metodología INCAE</span>
          </motion.p>
        </div>

        <motion.div {...fadeUp(0.5)}>
          <DiagnosticCard />
        </motion.div>
      </div>
    </DotTexture>
  );
}

export default Hero;
