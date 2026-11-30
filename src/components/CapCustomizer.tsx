import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface CapCustomizerProps {
  firstName: string;
  lastName: string;
  embroideryColor?: 'gold' | 'silver' | 'white';
}

export const CapCustomizer: React.FC<CapCustomizerProps> = ({
  firstName,
  lastName,
}) => {
  const displayTitle = firstName.trim() || lastName.trim()
    ? `Ing. ${firstName.trim() || 'Prénom'} ${lastName.trim() || 'Nom'}`
    : 'Ing. Votre Nom';

  return (
    <div className="relative w-full max-w-lg mx-auto bg-gradient-to-b from-[#181A20] to-[#0E1013] rounded-3xl p-6 md:p-8 border border-stone-800 shadow-2xl shadow-black/80">
      {/* Badge statut aperçu en direct */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-800/80 mb-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs uppercase tracking-widest text-stone-400 font-medium">
            Aperçu Haute Définition
          </span>
        </div>
        <span className="text-xs font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/20 flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Broderie Dorée
        </span>
      </div>

      {/* Rendu visuel 3D stylisé de la Toque */}
      <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#090A0D] border border-stone-800/60 overflow-hidden flex items-center justify-center p-4">
        {/* Effet d'éclairage de studio */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#D4AF37]/15 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-amber-500/5 blur-2xl pointer-events-none" />

        {/* Toque SVG vectorielle avec broderie dynamique */}
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 500 360"
            className="w-full h-full drop-shadow-[0_20px_25px_rgba(0,0,0,0.85)]"
          >
            <defs>
              <linearGradient id="capTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#252830" />
                <stop offset="40%" stopColor="#131418" />
                <stop offset="100%" stopColor="#0B0C0E" />
              </linearGradient>

              <linearGradient id="tasselGold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFECA8" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8A6C13" />
              </linearGradient>

              <linearGradient id="embroideryGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>

              {/* Filtre tissu velours pour réalisme */}
              <filter id="velvetTexture" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0.08 0" />
                <feBlend mode="multiply" in="SourceGraphic" result="blend" />
              </filter>
            </defs>

            {/* Crâne / Bandeau de tête inférieur */}
            <path
              d="M 175 195 C 175 255 325 255 325 195 L 325 220 C 325 275 175 275 175 220 Z"
              fill="#0F1014"
              stroke="#2A2D36"
              strokeWidth="2"
            />

            {/* Ruban de base avec reflets */}
            <path
              d="M 180 215 C 180 250 320 250 320 215"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeDasharray="4 2"
              opacity="0.8"
            />

            {/* Plateau carré de la toque en perspective isométrique */}
            {/* Sommet diamant : Gauche(60, 160) - Haut(250, 85) - Droite(440, 160) - Bas(250, 215) */}
            <polygon
              points="250,75 445,155 250,225 55,155"
              fill="url(#capTop)"
              stroke="#323640"
              strokeWidth="3"
            />

            {/* Épaisseur du bord du plateau */}
            <polygon
              points="55,155 250,225 250,234 55,164"
              fill="#0D0E11"
              stroke="#22252C"
              strokeWidth="1.5"
            />
            <polygon
              points="250,225 445,155 445,164 250,234"
              fill="#181A20"
              stroke="#22252C"
              strokeWidth="1.5"
            />

            {/* Bouton central doré */}
            <ellipse cx="250" cy="150" rx="9" ry="6" fill="url(#tasselGold)" stroke="#FFF2B8" strokeWidth="1" />

            {/* Cordon du pompon tombant sur le côté gauche */}
            <path
              d="M 250 150 Q 210 160 140 185 T 100 230"
              fill="none"
              stroke="url(#tasselGold)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Pompon doré tombant (franges) */}
            <polygon
              points="94,228 106,228 116,295 84,295"
              fill="url(#tasselGold)"
            />
            {/* Bague d'attache du pompon */}
            <ellipse cx="100" cy="235" rx="7" ry="3.5" fill="#FFE58F" />

            {/* Zone de Broderie Personnalisée sur le pan de la toque */}
            <g transform="rotate(-6 250 165)">
              {/* Ligne 1 : Titre et Nom de l'ingénieur */}
              <text
                x="250"
                y="155"
                textAnchor="middle"
                fill="#FFF1C2"
                fontSize="15"
                fontFamily="'Playfair Display', serif"
                fontWeight="700"
                letterSpacing="1"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.9))"
              >
                {displayTitle}
              </text>

              {/* Ligne 2 : Filière & Établissement */}
              <text
                x="250"
                y="175"
                textAnchor="middle"
                fill="#D4AF37"
                fontSize="10"
                fontFamily="'Inter', sans-serif"
                fontWeight="600"
                letterSpacing="2.5"
                filter="drop-shadow(0 1px 2px rgba(0,0,0,0.9))"
              >
                ENSAH • TDIA • PROMOTION 2027
              </text>
            </g>
          </svg>
        </div>

        {/* Badge promotionnel en surimpression */}
        <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-[#D4AF37]/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#F7D46D] flex items-center gap-1.5 shadow-lg">
          <span className="line-through text-stone-400 text-[11px]">50 DH</span>
          <span className="text-white font-bold">40 DH</span>
          <span className="bg-[#D4AF37] text-black font-extrabold text-[9px] px-1 rounded">-20%</span>
        </div>
      </div>

      {/* Récapitulatif dynamique des spécifications du produit */}
      <div className="mt-5 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-stone-300">
          <span className="text-stone-400">Texte brodé :</span>
          <span className="font-semibold text-white font-serif">{displayTitle}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-stone-300">
          <span className="text-stone-400">Mention officielle :</span>
          <span className="text-[#D4AF37] font-medium font-mono text-[11px]">ENSAH — TDIA — 2027</span>
        </div>
        <div className="flex items-center justify-between text-xs text-stone-300">
          <span className="text-stone-400">Finition :</span>
          <span className="text-stone-200 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Pompon fil doré & velours premium
          </span>
        </div>
      </div>
    </div>
  );
};
