import React from 'react';
import { DotTexture, SectionLabel, SlashItem } from '@/components/ui';

interface Benefit {
  label: string;
  text: string;
}

interface SeasonalCard {
  price: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    label: '2x1 en complementarios',
    text: 'Al adquirir el Plan SHIFTT más un complementario, el segundo no tiene costo. Se cobra el de precio mayor.',
  },
  {
    label: 'Paquetes personalizados',
    text: 'Si tu situación requiere un enfoque diferente, consulta disponibilidad para armar un paquete a tu medida.',
  },
  {
    label: 'Programa de referidos',
    text: 'Cuando tu referido realice su primer pago, recibes una sesión de 45 minutos sin costo.',
  },
];

const seasonalCards: SeasonalCard[] = [
  {
    price: 'Q50',
    description: 'Sesión de seguimiento (30 min): avance en tu búsqueda o preparación para entrevistas',
  },
  {
    price: 'Q50',
    description: 'Revisión trimestral de CV y LinkedIn: actualización según tus nuevos logros',
  },
];

/**
 * Beneficios — lista de beneficios incluidos en los servicios de SHIFTT Coaching
 * en una tarjeta de vidrio claro, y beneficios de temporada en vidrio sobre fondo oscuro.
 */
export function Beneficios() {
  return (
    <section className="wash-light py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionLabel>Además del servicio</SectionLabel>
        <h2
          className="font-display font-bold text-[#0A0A0A] mt-3"
          style={{ fontSize: 'clamp(32px, 4.6vw, 48px)', letterSpacing: '-0.035em', marginBottom: '28px' }}
        >
          Beneficios
        </h2>

        {/* Benefits list */}
        <div className="glass-light px-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.label}
              style={{
                borderTop: index > 0 ? '1px solid rgba(10,10,10,0.07)' : undefined,
                padding: '20px 0',
              }}
            >
              <SlashItem title={benefit.label} description={benefit.text} />
            </div>
          ))}
        </div>

        {/* Seasonal benefits */}
        <div style={{ marginTop: '48px' }}>
          <DotTexture className="px-6 py-7 md:px-8 rounded-[20px] overflow-hidden">
            <p
              className="font-body font-medium text-[13px] text-sky"
              style={{ marginBottom: '4px' }}
            >
              Para clientes activos
            </p>
            <h3
              className="font-display font-bold text-white"
              style={{ fontSize: '20px', marginBottom: '16px' }}
            >
              Beneficios de temporada
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[10px]">
              {seasonalCards.map((card) => (
                <div key={card.description} className="glass" style={{ padding: '16px 18px' }}>
                  <p className="font-display font-bold text-white tabular-nums" style={{ fontSize: '24px', letterSpacing: '-0.02em' }}>
                    {card.price}
                  </p>
                  <p
                    className="font-body font-normal"
                    style={{ fontSize: '14px', color: '#B3B8C2', lineHeight: 1.5, marginTop: '4px' }}
                  >
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </DotTexture>
        </div>
      </div>
    </section>
  );
}

export default Beneficios;
