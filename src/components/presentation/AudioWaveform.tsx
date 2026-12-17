import React from 'react';
import { motion } from 'framer-motion';

interface AudioWaveformProps {
  active: boolean;
  muted: boolean;
  levels?: number[];
}

const DEFAULT_BARS = [0.25, 0.45, 0.7, 0.9, 0.6, 0.8, 0.5, 0.35, 0.65, 0.4];

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  active,
  muted,
  levels,
}) => {
  const bars = levels && levels.length > 0 ? levels : DEFAULT_BARS;

  return (
    <div
      className="flex h-7 items-center gap-1 rounded-full border border-medical-100 bg-white/90 px-3 shadow-sm"
      aria-label={muted ? 'Audio muted' : active ? 'AI voice narrating' : 'Narration paused'}
    >
      {bars.map((val, idx) => {
        const heightPct = muted
          ? 20
          : active
          ? Math.max(22, Math.min(100, Math.round(val * 100)))
          : 22;

        return (
          <motion.span
            key={idx}
            animate={{
              height: active && !muted ? [`${heightPct}%`, `${Math.max(20, heightPct * 0.65)}%`, `${heightPct}%`] : '22%',
            }}
            transition={{
              duration: 0.55 + (idx % 3) * 0.14,
              repeat: active && !muted ? Infinity : 0,
              ease: 'easeInOut',
            }}
            className={`w-1 rounded-full transition-colors ${
              muted
                ? 'bg-slate-300'
                : active
                ? 'bg-gradient-to-t from-medical-600 to-tealcare-500'
                : 'bg-medical-200'
            }`}
            style={{ minHeight: '4px' }}
          />
        );
      })}
    </div>
  );
};
