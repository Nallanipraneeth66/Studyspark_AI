import GlassCard from './GlassCard.jsx';
import { BookOpen, Brain, Sparkles, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: BookOpen,
    title: '3D Flashcards',
    description: 'Flip between questions and answers with active recall tracking and keyboard shortcuts.',
    color: 'from-blue-500/20 to-primary-600/20 text-primary-400',
  },
  {
    icon: Brain,
    title: 'Interactive Quiz Mode',
    description: 'Test your knowledge with multiple choice options, immediate feedback, and explanations.',
    color: 'from-purple-500/20 to-indigo-600/20 text-purple-400',
  },
  {
    icon: Sparkles,
    title: 'Gemini AI Powered',
    description: 'Guaranteed structured responses engineered specifically for high-retention learning.',
    color: 'from-cyan-500/20 to-blue-600/20 text-cyan-400',
  },
  {
    icon: Zap,
    title: 'Instant Generation',
    description: 'Turn raw notes or topic titles into complete study sets in under 10 seconds.',
    color: 'from-amber-500/20 to-orange-600/20 text-amber-400',
  },
];

export default function FeatureCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 w-full">
      {FEATURES.map((f, i) => {
        const Icon = f.icon;
        return (
          <GlassCard key={i} hover className="p-6 space-y-3 border-white/15">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} border border-white/15 flex items-center justify-center shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white tracking-tight">{f.title}</h4>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{f.description}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}
