import React from 'react';
import { motion } from 'framer-motion';

interface AvatarVisualBackdropProps {
  darkCinema?: boolean;
  isSpeaking: boolean;
  audioLevels: number[];
}

const MOTES = [
  { id: 1, x: '8%', y: '78%', size: 7, delay: 0, dur: 9 },
  { id: 2, x: '18%', y: '24%', size: 5, delay: 1.2, dur: 11 },
  { id: 3, x: '34%', y: '86%', size: 8, delay: 0.6, dur: 10 },
  { id: 4, x: '52%', y: '18%', size: 6, delay: 2.1, dur: 12 },
  { id: 5, x: '68%', y: '82%', size: 9, delay: 0.9, dur: 9.5 },
  { id: 6, x: '84%', y: '28%', size: 6, delay: 1.7, dur: 11.5 },
  { id: 7, x: '91%', y: '70%', size: 7, delay: 2.6, dur: 10.2 },
  { id: 8, x: '44%', y: '62%', size: 5, delay: 1.4, dur: 8.8 },
];

export const AvatarVisualBackdrop: React.FC<AvatarVisualBackdropProps> = ({
  darkCinema = false,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Flowing bioluminescent aurora waves */}
      <motion.div
        animate={{
          x: ['-4%', '4%', '-4%'],
          y: ['-3%', '3%', '-3%'],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl ${
          darkCinema
            ? 'bg-gradient-to-br from-cyan-400/25 via-teal-400/20 to-emerald-400/15'
            : 'bg-gradient-to-br from-sky-300/30 via-teal-200/30 to-emerald-200/25'
        }`}
      />
      <motion.div
        animate={{
          x: ['5%', '-5%', '5%'],
          y: ['4%', '-4%', '4%'],
          scale: [1.05, 0.96, 1.05],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -bottom-24 -right-20 h-96 w-96 rounded-full blur-3xl ${
          darkCinema
            ? 'bg-gradient-to-tl from-sky-500/25 via-teal-400/20 to-emerald-300/20'
            : 'bg-gradient-to-tl from-teal-300/25 via-sky-200/30 to-emerald-200/25'
        }`}
      />

      {/* Bioluminescent floating particles */}
      {MOTES.map((mote) => (
        <motion.span
          key={mote.id}
          initial={{ opacity: 0.15, y: 0 }}
          animate={{
            y: [-16, 16, -16],
            x: [-8, 10, -8],
            opacity: darkCinema ? [0.25, 0.85, 0.25] : [0.2, 0.65, 0.2],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: mote.dur,
            repeat: Infinity,
            delay: mote.delay,
            ease: 'easeInOut',
          }}
          style={{ left: mote.x, top: mote.y, width: mote.size, height: mote.size }}
          className={`absolute rounded-full ${
            darkCinema
              ? 'bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.9)]'
              : 'bg-teal-400/70 shadow-[0_0_12px_rgba(20,184,166,0.55)]'
          }`}
        />
      ))}
    </div>
  );
};

export const LuminousAvatarGuide: React.FC<{
  isSpeaking: boolean;
  audioLevels: number[];
  darkCinema?: boolean;
}> = ({ isSpeaking, audioLevels, darkCinema = false }) => {
  const avgEnergy =
    audioLevels.length > 0
      ? audioLevels.reduce((sum, v) => sum + v, 0) / audioLevels.length
      : isSpeaking
      ? 0.45
      : 0.12;

  const auraScale = 1 + avgEnergy * 0.28;

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-tealcare-200/60 bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-md">
      <div className="relative flex h-8 w-8 items-center justify-center">
        {/* Audio-reactive Avatar aura ring */}
        <motion.span
          animate={{ scale: isSpeaking ? auraScale : 1, opacity: isSpeaking ? 0.75 : 0.3 }}
          transition={{ duration: 0.18 }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400 via-teal-400 to-emerald-400 blur-[3px]"
        />
        <svg viewBox="0 0 40 40" className="relative z-10 h-8 w-8" aria-hidden="true">
          <defs>
            <radialGradient id="avatarOrb" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="55%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="url(#avatarOrb)" />
          {/* Gentle luminous eyes with soft blink */}
          <motion.ellipse
            cx="14.5"
            cy="17"
            rx="1.8"
            ry="2.2"
            fill="#ECFEFF"
            animate={{ scaleY: [1, 1, 0.15, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            style={{ originY: '17px' }}
          />
          <motion.ellipse
            cx="25.5"
            cy="17"
            rx="1.8"
            ry="2.2"
            fill="#ECFEFF"
            animate={{ scaleY: [1, 1, 0.15, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            style={{ originY: '17px' }}
          />
          {/* Lip-sync harmonic smile wave */}
          <motion.path
            d={
              isSpeaking
                ? `M13 24 Q20 ${24 + Math.round(avgEnergy * 7)} 27 24`
                : 'M14 24 Q20 27 26 24'
            }
            fill="none"
            stroke="#CCFBF1"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="hidden sm:block text-left leading-tight">
        <div className={`text-[10px] font-bold uppercase tracking-wider ${darkCinema ? 'text-teal-700' : 'text-tealcare-700'}`}>
          AI Wellness Avatar
        </div>
        <div className="text-[11px] font-medium text-slate-600">
          {isSpeaking ? 'Soft Voice Active' : 'Standing By'}
        </div>
      </div>
    </div>
  );
};
