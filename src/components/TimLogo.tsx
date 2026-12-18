import React from 'react';

interface TimLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-11 w-11 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const TimLogo: React.FC<TimLogoProps> = ({
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={`tim-logo-frame inline-flex shrink-0 items-center justify-center overflow-hidden ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/aistudio/unnamed_1e4275f0.webp`}
        alt="TIM — The IT Mechanics emblem"
        className="h-full w-full object-cover scale-[1.35]"
      />
    </span>
  );
};
