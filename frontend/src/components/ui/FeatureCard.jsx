import GlassCard from './GlassCard.jsx';
import { BookOpen, Brain, Sparkles, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: BookOpen,
    title: '3D Flashcards',
    description: 'Flip between questions and answers with active recall tracking & keyboard shortcuts.',
    color: 'from-blue-500/15 to-primary-600/15 text-primary-400',
  },
  {
    icon: Brain,
    title: 'Interactive Quiz Mode',
    description: 'Test your knowledge with multiple choice options, immediate feedback, & explanations.',
    color: 'from-purple-500/15 to-indigo-600/15 text-purple-400',
  },
  {
    icon: Sparkles,
    title: 'Gemini AI Intelligence',
    description: 'Guaranteed structured responses engineered specifically for high-retention learning.',
    color: 'from-cyan-500/15 to-blue-600/15 text-cyan-400',
  },
  {
    icon: Zap,
    title: 'Instant Generation',
    description: 'Turn raw notes or topic titles into complete study sets in seconds.',
    color: 'from-amber-500/15 to-orange-600/15 text-amber-400',
  },
];

export default function FeatureCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
      {FEATURES.map((f, i) => {
        const Icon = f.icon;
        return (
          <GlassCard key={i} hover className="max-h-[160px] min-h-[140px] p-5 sm:p-6 space-y-3 border-white/12 flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${f.color} border border-white/10 flex items-center justify-center shrink-0`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">{f.title}</h4>
            </div>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-normal">{f.description}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}
