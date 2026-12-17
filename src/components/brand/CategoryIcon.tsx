import React from 'react';
import {
  Activity,
  Apple,
  BookOpenCheck,
  Brain,
  BriefcaseMedical,
  Clock,
  Eye,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Moon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
} from 'lucide-react';

interface CategoryIconProps {
  name: string;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, className = 'h-5 w-5' }) => {
  switch (name) {
    case 'Moon':
      return <Moon className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'HeartPulse':
      return <HeartPulse className={className} />;
    case 'Apple':
      return <Apple className={className} />;
    case 'Brain':
      return <Brain className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Stethoscope':
      return <Stethoscope className={className} />;
    case 'BriefcaseMedical':
      return <BriefcaseMedical className={className} />;
    case 'Eye':
      return <Eye className={className} />;
    case 'BookOpenCheck':
      return <BookOpenCheck className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Target':
      return <Target className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Lightbulb':
      return <Lightbulb className={className} />;
    default:
      return <HeartPulse className={className} />;
  }
};
