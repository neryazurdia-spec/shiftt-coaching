import React from 'react';

export interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

/**
 * SectionLabel — etiqueta corta sobre cada título de sección.
 * Azul sobre fondo claro; azul luz (`light`) sobre fondo oscuro, ambos con contraste legible.
 */
export function SectionLabel({ children, light = false, className = '' }: SectionLabelProps) {
  return (
    <span
      className={['font-body font-medium text-[13px]', light ? 'text-sky' : 'text-accent', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}

export default SectionLabel;
