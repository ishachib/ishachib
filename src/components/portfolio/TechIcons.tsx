import { BrainCircuit, BarChart3, Layers, Palette } from 'lucide-react';
import type { SkillIconKey } from '@/data/portfolio';

interface TechIconProps {
  type: SkillIconKey;
  className?: string;
}

export function TechIcon({ type, className = 'h-6 w-6' }: TechIconProps) {
  switch (type) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.1L12 22l7.4-1.9L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.6 1.3-15.3H12z" />
          <path
            fill="#FFFFFF"
            d="M12 9.4H8.6l-.2-2.3H12V4.9H6.1l.6 6.7H12V9.4zm0 5.9l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 9.4v2.2h2.9l-.3 3-2.6.7v2.3l4.7-1.3.6-6.9H12zm0-4.5v2.2h5.7l.2-2.2H12z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.1L12 22l7.4-1.9L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l6-1.6 1.3-15.3H12z" />
          <path
            fill="#FFFFFF"
            d="M12 9.4H8.4l-.2-2.2H12V5H6.1l.6 6.6H12V9.4zm0 5.9l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 9.4v2.2h2.9l-.3 3-2.6.7v2.3l4.7-1.3.6-6.9H12zm0-4.4v2.2h5.7l.2-2.2H12z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#1A1A1A"
            d="M10.7 17.5c0 1.4-.8 2.2-2.2 2.2-1 0-1.7-.5-2.1-1.2l1.2-.7c.2.4.5.6.9.6.5 0 .7-.2.7-.9v-4.6h1.5v4.6zm2.4.3c.4.6 1 1 1.8 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.4-2.1 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.7 2.2-1.5 0-2.5-.7-3-1.6l1.2-.8z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="none" stroke="#00758F" strokeWidth="1.7" />
          <path
            d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"
            fill="none"
            stroke="#00758F"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
            fill="none"
            stroke="#F29111"
            strokeWidth="1.7"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#336791"
            d="M12 3C7.8 3 4.5 5.4 4.5 9.2c0 2.7 1.4 5.1 3.7 6.3.4 2.1 1.6 4.7 3.8 5.5 2.2-.8 3.4-3.4 3.8-5.5 2.3-1.2 3.7-3.6 3.7-6.3C19.5 5.4 16.2 3 12 3z"
          />
          <circle cx="9.6" cy="9.4" r="1.1" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.4" r="1.1" fill="#FFFFFF" />
          <path d="M12 11.5v5.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'fullstack':
      return <Layers className={`${className} text-lavender`} />;
    case 'ai':
      return <BrainCircuit className={`${className} text-lavender`} />;
    case 'uiux':
      return <Palette className={`${className} text-lavender`} />;
    case 'data':
      return <BarChart3 className={`${className} text-lavender`} />;
  }
}
