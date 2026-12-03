import type { CSSProperties, ReactNode } from 'react';
import { useTilt } from '@/hooks/useTilt';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  max?: number;
}

/** Glass card that tilts in 3D toward the cursor with a tracking shine. */
export default function TiltCard({ children, className = '', style, max = 8 }: TiltCardProps) {
  const tilt = useTilt({ max });
  return (
    <div ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave} className={`tilt ${className}`} style={style}>
      {children}
    </div>
  );
}
