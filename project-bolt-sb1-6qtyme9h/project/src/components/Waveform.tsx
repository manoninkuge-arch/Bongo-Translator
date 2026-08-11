import { useEffect, useState } from 'react';

interface Props {
  active: boolean;
  bars?: number;
  className?: string;
  color?: string;
}

export default function Waveform({ active, bars = 28, className = '', color = 'bg-white' }: Props) {
  const [heights, setHeights] = useState<number[]>(() => Array.from({ length: bars }, () => 20));

  useEffect(() => {
    if (!active) {
      setHeights(Array.from({ length: bars }, () => 15));
      return;
    }
    const id = setInterval(() => {
      setHeights(Array.from({ length: bars }, () => 20 + Math.random() * 80));
    }, 90);
    return () => clearInterval(id);
  }, [active, bars]);

  return (
    <div className={`flex items-center justify-center gap-[3px] ${className}`}>
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full ${color} ${active ? 'opacity-90' : 'opacity-25'} transition-all`}
          style={{
            height: `${h}%`,
            transitionDuration: active ? '90ms' : '300ms',
            animationDelay: `${i * 20}ms`,
          }}
        />
      ))}
    </div>
  );
}
