import React from 'react';
import { Volume2 } from 'lucide-react';

interface SentenceHighlighterProps {
  sentences: string[];
  activeIndex: number;
  visible?: boolean;
}

export const SentenceHighlighter: React.FC<SentenceHighlighterProps> = ({
  sentences,
  activeIndex,
  visible = true,
}) => {
  if (!visible || sentences.length === 0) return null;

  return (
    <div className="rounded-2xl border border-medical-100/90 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md">
      <div className="flex items-start gap-2.5">
        <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
        <p className="text-xs leading-relaxed text-slate-500 sm:text-sm lg:text-[15px]">
          {sentences.map((sentence, idx) => {
            const isActive = idx === activeIndex;
            const isSpoken = activeIndex >= 0 && idx < activeIndex;
            return (
              <span
                key={`${idx}-${sentence.slice(0, 12)}`}
                className={`mr-1.5 inline rounded-md px-1 py-0.5 transition-all duration-300 ${
                  isActive
                    ? 'bg-medical-100/90 font-semibold text-medical-900 shadow-sm'
                    : isSpoken
                    ? 'text-slate-600'
                    : 'text-slate-400'
                }`}
              >
                {sentence}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
};
