'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui';

interface Service {
  price: string;
  priceNote: string;
  title: string;
  description: string;
  highlight?: boolean;
  recommended?: boolean;
  backDescription: string;
}

const services: Service[] = [
  {
    price: 'Q100', priceNote: '· Q150 para 2',
    title: 'Aprende a usar los filtros de LinkedIn a tu favor',
    recommended: true,
    description: 'Cómo encontrar a tu próximo jefe directo',
    backDescription: 'Aprendes a usar la búsqueda avanzada de LinkedIn para identificar hiring managers en las empresas que te interesan. Una clase práctica que transforma LinkedIn de red pasiva en herramienta activa de prospección laboral con resultados inmediatos.',
  },
  {
    price: 'Q75', priceNote: '/ sesión',
    title: 'Preparación para entrevista',
    description: 'Modalidad 1: simulación en vivo (1:1)',
    backDescription: 'Sesión 1:1 donde simulamos la entrevista en tiempo real. Practicas bajo presión y recibes retroalimentación inmediata sobre estructura de respuestas y manejo del tiempo. Aplicamos metodología STAR para convertir tus experiencias en historias de alto impacto.',
  },
  {
    price: 'Q50', priceNote: '/ sesión',
    title: 'Preparación para entrevista',
    description: 'A tu ritmo por escrito o en nota de voz',
    backDescription: 'Recibes un banco de preguntas adaptadas al puesto específico. Las respondes a tu ritmo por escrito o en nota de voz y recibes retroalimentación detallada con versiones mejoradas de cada respuesta. Ideal si tienes tiempo limitado antes de la entrevista.',
  },
  {
    price: 'Q50', priceNote: '',
    title: 'Presupuesto personal',
    description: '¿Cuánto debo pedir o aceptar de salario?',
    backDescription: 'Calculamos tu número real: cuánto necesitas ganar para cubrir gastos y ahorrar. Con esa base construimos tu rango salarial negociable respaldado por datos de mercado. Sales con una respuesta concreta para cuáles son tus expectativas salariales.',
  },
  {
    price: 'Q50', priceNote: '',
    title: 'Header de LinkedIn personalizado',
    description: 'Diseñado según tus objetivos de carrera',
    backDescription: 'Tu banner es lo primero que ve un reclutador. Diseñamos uno que comunica tu propuesta de valor e industria objetivo en menos de 3 segundos. Formato optimizado para desktop y mobile, entregado listo para subir directamente a tu perfil de LinkedIn.',
  },
  {
    price: 'Q125', priceNote: '',
    title: 'Asesoría Claude IA & Capabilities',
    description: 'Cómo aprender a usar Claude AI, conocer habilidades productivas y su uso aplicado en el ámbito profesional.',
    backDescription: 'Sesión práctica para usar Claude como herramienta real de trabajo: prompts efectivos, automatización de tareas repetitivas y aceleración de tu búsqueda laboral. Sales aplicando IA de forma concreta, con ventaja inmediata sobre otros candidatos.',
  },
];

function FlipIcon({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5" />
    </svg>
  );
}

const CARD_HEIGHT = 236;

const faceBase: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 20,
  padding: '22px',
};

/**
 * Complementarios — servicios a la carta. Cada tarjeta se voltea al tocarla
 * (cara frontal de vidrio claro, cara trasera oscura con glow azul).
 * La clase de filtros de LinkedIn va primero, marcada como recomendada.
 */
export function Complementarios() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="servicios" className="wash-light py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionLabel>A la carta</SectionLabel>
        <h2
          className="font-display font-bold text-[#0A0A0A] mt-3 mb-10"
          style={{ fontSize: 'clamp(32px, 4.6vw, 48px)', letterSpacing: '-0.035em' }}
        >
          Servicios complementarios
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const isFlipped = flipped.has(index);
            return (
              <motion.div
                key={`${service.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}
              >
                <div
                  onClick={() => toggle(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggle(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${service.title}: ${isFlipped ? 'volver' : 'ver detalle'}`}
                  className="rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  style={{ perspective: '1200px', cursor: 'pointer', height: `${CARD_HEIGHT}px` }}
                >
                  <div
                    className="motion-reduce:!transition-none"
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '100%',
                      transformStyle: 'preserve-3d',
                      transition: 'transform 0.7s cubic-bezier(.22,.8,.24,1)',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* FRONT */}
                    <div
                      style={{
                        ...faceBase,
                        background: 'rgba(255,255,255,0.95)',
                        border: '1px solid rgba(10,10,10,0.07)',
                        boxShadow: 'inset 0 1px 0 #fff, 0 18px 36px -24px rgba(27,78,216,0.32)',
                        outline: service.recommended ? '2px solid #1B4ED8' : undefined,
                        outlineOffset: service.recommended ? '-2px' : undefined,
                        gap: '6px',
                      }}
                    >
                      {service.recommended && (
                        <span className="self-start font-body font-semibold text-[12px] text-white bg-accent rounded-full px-2.5 py-1 mb-1">
                          Recomendado
                        </span>
                      )}
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className="font-display font-bold tabular-nums"
                          style={{ fontSize: '30px', letterSpacing: '-0.03em', lineHeight: 1, color: service.highlight ? '#1B4ED8' : '#0A0A0A' }}
                        >
                          {service.price}
                        </span>
                        {service.priceNote && <span className="font-body text-[13px] text-g2">{service.priceNote}</span>}
                      </div>
                      <p className="font-display font-semibold text-[16px] leading-snug text-[#0A0A0A] mt-2">{service.title}</p>
                      <p className="font-body text-[14px] text-g2">{service.description}</p>
                      <span className="mt-auto flex items-center gap-1.5 font-body font-semibold text-[13px] text-accent">
                        <FlipIcon color="#1B4ED8" />
                        Toca para ver más
                      </span>
                    </div>

                    {/* BACK */}
                    <div
                      style={{
                        ...faceBase,
                        transform: 'rotateY(180deg)',
                        background: 'radial-gradient(260px 180px at 100% 0%, rgba(27,78,216,0.4), transparent 70%), #0F1116',
                        border: '1px solid rgba(255,255,255,0.08)',
                        justifyContent: 'space-between',
                      }}
                    >
                      <p className="font-body text-[14px] leading-relaxed text-[#D1D5DB]">{service.backDescription}</p>
                      <span className="flex items-center gap-1.5 font-body font-semibold text-[13px] text-sky">
                        <FlipIcon color="#7C9BF5" />
                        Volver
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Complementarios;
