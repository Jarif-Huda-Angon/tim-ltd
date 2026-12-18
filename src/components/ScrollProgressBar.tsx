import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(
        100,
        Math.max(0, (window.scrollY / docHeight) * 100)
      );
      setProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#EA580C] transition-[width] duration-75 dark:bg-[#F97316]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
