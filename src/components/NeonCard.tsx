import React, { useRef } from 'react';

interface NeonCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: 'div' | 'article';
}

export const NeonCard: React.FC<NeonCardProps> = ({
  children,
  className = '',
  as = 'div',
  onMouseMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
    }
    onMouseMove?.(event);
  };

  const Component = as;

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`tim-neon-card rounded-2xl ${className}`}
      {...rest}
    >
      <div className="tim-neon-spotlight" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </Component>
  );
};
