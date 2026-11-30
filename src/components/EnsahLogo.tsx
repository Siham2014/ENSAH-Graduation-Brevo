import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'compact' | 'monochrome';
}

export const EnsahLogo: React.FC<LogoProps> = ({ className = "h-12", variant = 'full' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Blason Stylisé Authentique ENSAH / UAE */}
      <div className="relative flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-[#1A1C23] to-[#0A0B0E] p-[1.5px] shadow-lg shadow-black/40">
        <div className="w-full h-full rounded-[10px] bg-[#12141A] flex items-center justify-center border border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-colors">
          <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
            {/* Sommet toque et graduation */}
            <path
              d="M24 10 L40 18 L24 26 L8 18 Z"
              fill="url(#ensahGoldGrad)"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            {/* Base diplôme / arche du savoir ENSAH */}
            <path
              d="M14 22 V30 C14 35.5 24 38 24 38 C24 38 34 35.5 34 30 V22"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Pompon doré */}
            <path d="M37 20 V29" stroke="#FFF0BE" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="37" cy="30" r="1.5" fill="#FFF0BE" />
            
            {/* Symbole IA & Réseau TDIA */}
            <circle cx="24" cy="28" r="1.5" fill="#D4AF37" />
            <line x1="20" y1="28" x2="28" y2="28" stroke="#D4AF37" strokeWidth="1" strokeDasharray="1 1" />

            <defs>
              <linearGradient id="ensahGoldGrad" x1="8" y1="10" x2="40" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF1BE" />
                <stop offset="0.5" stopColor="#D4AF37" />
                <stop offset="1" stopColor="#99771A" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {variant !== 'compact' && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span className="font-serif tracking-wider font-bold text-white text-base leading-tight">
              ENSAH
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] font-semibold border border-[#D4AF37]/30">
              TDIA 3
            </span>
          </div>
          <span className="text-[10px] text-stone-400 font-medium tracking-wide">
            École Nationale des Sciences Appliquées d'Al Hoceïma
          </span>
          <span className="text-[9px] text-stone-500 font-normal">
            Université Abdelmalek Essaâdi
          </span>
        </div>
      )}
    </div>
  );
};
