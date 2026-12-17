import React from 'react';

interface NeonCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: 'div' | 'article';
}

export const NeonCard: React.FC<NeonCardProps> = ({
  children,
  className = '',
  as = 'div',
  ...rest
}) => {
  const Component = as;

  return (
    <Component
      className={`tim-neon-card rounded-2xl ${className}`}
      {...rest}
    >
      <div className="flex h-full flex-col justify-between">{children}</div>
    </Component>
  );
};
