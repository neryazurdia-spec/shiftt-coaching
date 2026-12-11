'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DotTexture, SectionLabel, Button } from '@/components/ui';

const paymentMethods = ['Transferencia BAC', 'Transferencia BI', 'Link de pago al agendar'] as const;

const steps = [
  { title: 'Agenda en Google Calendar', text: '30 minutos, sin compromiso. Confirmas en segundos.' },
  { title: 'Confirma tu lugar con el pago', text: 'Para garantizar tu espacio aplica tu pago previamente.' },
  { title: 'Sesión de 70 minutos', text: 'Trabajamos tu CV, tu LinkedIn y tu plan de 3 meses.' },
] as const;

/**
 * CTAFinal — cierre en dos columnas: llamado a agendar con medios de pago,
 * y una tarjeta de vidrio con los 3 pasos desde que agendas hasta tu sesión.
 */
export function CTAFinal() {
  return (
    <DotTexture glowPosition="center" className="py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}
        className="max-w-[1200px] mx-auto px-6 grid gap-10 md:grid-cols-2 items-center"
      >
        <div>
          <SectionLabel light>¿Listo para el cambio?</SectionLabel>
          <h2
            className="font-display font-bold text-white mt-3 mb-8"
            style={{ fontSize: 'clamp(32px, 4.6vw, 48px)', letterSpacing: '-0.035em', lineHeight: 1.04 }}
          >
            Agenda tu discovery call gratuita
          </h2>
          <Button
            variant="primary"
            href="https://calendar.app.google/4Be7DMWFuFzKJqDv7"
            target="_blank"
            className="px-8 py-4 text-[15px]"
          >
            Agendar ahora <span aria-hidden="true">→</span>
          </Button>
          <div className="flex flex-wrap gap-2 mt-6">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="font-body text-[13px] text-[#D1D5DB] rounded-full px-3 py-1.5"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <ol className="glass px-6 py-2 list-none m-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-4 py-4"
              style={{
                gridTemplateColumns: '36px minmax(0,1fr)',
                borderTop: i > 0 ? '1px solid rgba(255,255,255,0.08)' : undefined,
              }}
            >
              <span
                className="w-9 h-9 rounded-full grid place-items-center font-display font-bold text-[15px] text-sky"
                style={{ background: 'rgba(124,155,245,0.16)' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div>
                <p className="font-display font-semibold text-[16px] text-white">{step.title}</p>
                <p className="font-body text-[14px] text-[#B3B8C2] mt-0.5">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </DotTexture>
  );
}

export default CTAFinal;
