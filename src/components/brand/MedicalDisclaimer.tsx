import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { STANDARD_MEDICAL_DISCLAIMER } from '../../data/categories';

interface MedicalDisclaimerProps {
  compact?: boolean;
  text?: string;
}

export const MedicalDisclaimer: React.FC<MedicalDisclaimerProps> = ({
  compact = false,
  text = STANDARD_MEDICAL_DISCLAIMER,
}) => {
  if (compact) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-medical-100 bg-medical-50/80 px-3.5 py-2 text-xs text-slate-600">
        <ShieldAlert className="h-4 w-4 shrink-0 text-medical-600" />
        <span>{text}</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-medical-100 bg-white/90 p-4 shadow-sm">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
        <ShieldAlert className="h-5 w-5" />
      </div>
      <div className="text-sm leading-relaxed text-slate-600">
        <span className="font-semibold text-slate-800">Medical Accuracy & Educational Disclaimer: </span>
        {text}
      </div>
    </div>
  );
};
