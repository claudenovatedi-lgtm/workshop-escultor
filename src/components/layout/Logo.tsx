import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ variant = 'dark', size = 'md', className }: LogoProps) {
  const textColor = variant === 'light' ? '#EDE6D6' : '#141F1B';
  const goldColor = '#A9843C';

  const sizes = {
    sm: { icon: 28, title: 13, sub: 9 },
    md: { icon: 36, title: 15, sub: 10 },
    lg: { icon: 44, title: 18, sub: 11 },
  };

  const s = sizes[size];

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Crossed stonemason tools SVG logo */}
      <svg width={s.icon} height={s.icon} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle with greca dots */}
        <circle cx="22" cy="22" r="20.5" stroke={goldColor} strokeWidth="1"/>
        {/* Gouge (chisel) — top-left to bottom-right */}
        <line x1="9" y1="9" x2="35" y2="35" stroke={goldColor} strokeWidth="1.8" strokeLinecap="square"/>
        {/* Handle of gouge */}
        <rect x="6.5" y="6" width="5" height="10" rx="0" transform="rotate(-45 6.5 6)" fill={goldColor} opacity="0.85"/>
        {/* Mallet — top-right to bottom-left */}
        <line x1="35" y1="9" x2="9" y2="35" stroke={goldColor} strokeWidth="1.8" strokeLinecap="square"/>
        {/* Head of mallet */}
        <rect x="29" y="5" width="8" height="5" rx="0" transform="rotate(45 29 5)" fill={goldColor} opacity="0.85"/>
        {/* Center dot */}
        <circle cx="22" cy="22" r="2" fill={goldColor}/>
        {/* Greca dots on circle */}
        {[0,45,90,135,180,225,270,315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = 22 + 20 * Math.cos(rad);
          const y = 22 + 20 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="1" fill={goldColor} opacity="0.7"/>;
        })}
      </svg>

      {/* Text */}
      <div className="flex flex-col leading-none">
        <span
          className="font-display font-semibold tracking-wide uppercase"
          style={{ fontSize: s.title, color: textColor, letterSpacing: '0.06em' }}
        >
          Escultor Carballo
        </span>
        <span
          className="font-sans uppercase tracking-widest mt-0.5"
          style={{ fontSize: s.sub, color: goldColor, letterSpacing: '0.2em' }}
        >
          Maestro Cantero · 1980
        </span>
      </div>
    </div>
  );
}
