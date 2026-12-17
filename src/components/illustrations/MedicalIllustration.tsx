import React from 'react';
import { motion } from 'framer-motion';
import type { IllustrationKey } from '../../types/health';

interface MedicalIllustrationProps {
  type?: IllustrationKey;
  imageUrl?: string;
  alt?: string;
  compact?: boolean;
}

export const MedicalIllustration: React.FC<MedicalIllustrationProps> = ({
  type = 'lifestyle',
  imageUrl,
  alt = 'Medical educational illustration',
  compact = false,
}) => {
  if (imageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-medical-100 bg-white shadow-card">
        <img src={imageUrl} alt={alt} className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-medical-100/80 bg-gradient-to-br from-medical-50 via-white to-tealcare-50 shadow-card ${
        compact ? 'p-4' : 'p-6 lg:p-8'
      }`}
    >
      {/* Ambient soft medical glow */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-gradient-to-tr from-medical-200/40 via-tealcare-100/50 to-vital-100/40 blur-2xl"
      />

      <div className="relative z-10 flex h-full w-full max-w-[300px] items-center justify-center">
        {renderGraphic(type)}
      </div>
    </div>
  );
};

function renderGraphic(type: IllustrationKey): React.ReactNode {
  switch (type) {
    case 'sleep':
    case 'environment':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <motion.circle
            cx="130"
            cy="120"
            r="84"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '130px', originY: '120px' }}
          />
          <circle cx="130" cy="120" r="64" fill="#E0F2FE" opacity="0.6" />
          <motion.path
            d="M148 72C120 76 100 100 104 128C108 154 132 172 158 168C140 180 114 180 96 164C76 146 76 112 96 92C112 76 132 68 148 72Z"
            fill="url(#moonGrad)"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="176"
            cy="88"
            r="5"
            fill="#14B8A6"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.circle
            cx="188"
            cy="124"
            r="3.5"
            fill="#0284C7"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.7 }}
          />
          {/* Calm sleep waveform */}
          <motion.path
            d="M64 196 Q96 182 130 196 T196 196"
            fill="none"
            stroke="#0D9488"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="160"
            animate={{ strokeDashoffset: [160, 0, 160] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'schedule':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="120" r="76" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="130" cy="120" r="62" fill="#F0F9FF" stroke="#CCFBF1" strokeWidth="3" />
          <line x1="130" y1="64" x2="130" y2="74" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <line x1="130" y1="166" x2="130" y2="176" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="120" x2="84" y2="120" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <line x1="176" y1="120" x2="186" y2="120" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <line x1="130" y1="120" x2="130" y2="86" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <motion.line
            x1="130"
            y1="120"
            x2="164"
            y2="132"
            stroke="#0D9488"
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '130px', originY: '120px' }}
          />
          <circle cx="130" cy="120" r="6" fill="#0284C7" />
          <path d="M56 196 H204" stroke="#10B981" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case 'heart':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <motion.circle
            cx="130"
            cy="118"
            r="78"
            fill="#E0F2FE"
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '130px', originY: '118px' }}
          />
          <motion.path
            d="M130 168 C130 168 72 132 72 94 C72 74 88 60 106 60 C118 60 126 67 130 75 C134 67 142 60 154 60 C172 60 188 74 188 94 C188 132 130 168 130 168 Z"
            fill="#0284C7"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '130px', originY: '115px' }}
          />
          <motion.path
            d="M52 118 H94 L106 94 L122 140 L138 86 L152 126 L162 118 H208"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="240"
            animate={{ strokeDashoffset: [240, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'liver':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="120" r="76" fill="#CCFBF1" opacity="0.65" />
          <motion.path
            d="M72 118 C72 84 106 72 148 76 C178 78 194 90 190 108 C184 134 150 130 132 146 C116 160 88 164 78 152 C70 142 72 130 72 118 Z"
            fill="#0D9488"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '130px', originY: '118px' }}
          />
          <path d="M126 78 C126 102 122 124 114 148" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" fill="none" />
          <motion.circle
            cx="174"
            cy="158"
            r="20"
            fill="#FFFFFF"
            stroke="#10B981"
            strokeWidth="3.5"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          />
          <path d="M166 158 L172 164 L184 152" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'screen':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <rect x="76" y="48" width="108" height="148" rx="18" fill="#0F172A" />
          <rect x="84" y="60" width="92" height="122" rx="10" fill="#E0F2FE" />
          <motion.line
            x1="62"
            y1="176"
            x2="198"
            y2="64"
            stroke="#0284C7"
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <circle cx="130" cy="120" r="24" fill="#CCFBF1" />
          <path d="M134 108 C124 110 118 118 120 128 C122 135 130 140 138 138 C132 142 122 142 116 135 C110 128 112 115 120 109 C125 106 130 106 134 108 Z" fill="#0D9488" />
        </svg>
      );

    case 'relaxation':
    case 'mental':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          {[78, 58, 38].map((r, i) => (
            <motion.circle
              key={r}
              cx="130"
              cy="120"
              r={r}
              fill={i === 2 ? '#0D9488' : i === 1 ? '#CCFBF1' : '#E0F2FE'}
              animate={{ scale: [0.94, 1.08, 0.94] }}
              transition={{ duration: 5, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
              style={{ originX: '130px', originY: '120px' }}
            />
          ))}
          <path
            d="M114 120 C114 111 121 104 130 104 C139 104 146 111 146 120 C146 129 139 136 130 136"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'nutrition':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="122" r="76" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <path d="M130 56 A66 66 0 0 0 130 188 Z" fill="#10B981" opacity="0.82" />
          <path d="M130 56 A66 66 0 0 1 196 122 L130 122 Z" fill="#0284C7" opacity="0.82" />
          <path d="M130 122 L196 122 A66 66 0 0 1 130 188 Z" fill="#14B8A6" opacity="0.78" />
          <circle cx="130" cy="122" r="66" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="130" y1="56" x2="130" y2="188" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="130" y1="122" x2="196" y2="122" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );

    case 'caffeine':
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="120" r="76" fill="#F0F9FF" />
          <rect x="86" y="92" width="76" height="68" rx="14" fill="#0284C7" />
          <path d="M162 104 H174 C182 104 188 110 188 118 C188 126 182 132 174 132 H162" fill="none" stroke="#0284C7" strokeWidth="6" />
          <motion.path
            d="M108 78 Q114 68 108 58 M130 78 Q136 68 130 58"
            stroke="#14B8A6"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
          <circle cx="124" cy="126" r="14" fill="#FFFFFF" opacity="0.9" />
          <path d="M117 126 L122 131 L132 121" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 260 240" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="120" r="76" fill="#E0F2FE" opacity="0.65" />
          <motion.path
            d="M130 54 L182 78 V124 C182 158 158 182 130 192 C102 182 78 158 78 124 V78 L130 54 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="4"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M130 96 V144 M106 120 H154" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
  }
}
