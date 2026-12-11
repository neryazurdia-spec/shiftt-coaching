import React from 'react';

export type GlowPosition = 'top-right' | 'top-left' | 'center';

export interface DotTextureProps {
  children: React.ReactNode;
  className?: string;
  glowPosition?: GlowPosition;
  id?: string;
}

/** Coordenadas del glow azul principal según la posición pedida. */
const GLOW_COORDS: Record<GlowPosition, string> = {
  'top-right': '82% 8%',
  'top-left': '18% 8%',
  center: '50% 40%',
};

function buildBackground(position: string): string {
  return [
    `radial-gradient(700px 480px at ${position}, rgba(27,78,216,0.34), transparent 70%)`,
    'radial-gradient(620px 460px at 0% 100%, rgba(124,155,245,0.12), transparent 70%)',
    'radial-gradient(circle at center, rgba(255,255,255,0.07) 0.7px, transparent 0.7px)',
    '#0A0A0A',
  ].join(', ');
}

/**
 * DotTexture — fondo oscuro con textura de puntos, glow azul y una mancha suave de azul claro.
 * `glowPosition` controla dónde aparece el glow principal.
 */
export function DotTexture({ children, className = '', glowPosition = 'top-right', id }: DotTextureProps) {
  return (
    <div
      id={id}
      className={['relative', className].filter(Boolean).join(' ')}
      style={{
        background: buildBackground(GLOW_COORDS[glowPosition]),
        backgroundSize: '100% 100%, 100% 100%, 8px 8px, auto',
      }}
    >
      {children}
    </div>
  );
}

export default DotTexture;
