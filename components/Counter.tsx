import React, { useEffect, useRef, useState } from 'react';

interface CounterProps {
  target: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

const Counter: React.FC<CounterProps> = ({ 
  target, 
  duration = 2000, 
  decimals = 0, 
  suffix = '', 
  className = '' 
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const startTime = performance.now();
    const startValue = 0;
    const endValue = target;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      const currentValue = startValue + (endValue - startValue) * easeOut;
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, target, duration]);

  const formattedCount = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();

  return (
    <span ref={elementRef} className={className}>
      {formattedCount}{suffix}
    </span>
  );
};

export default Counter;
