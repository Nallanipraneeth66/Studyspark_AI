import { motion } from 'motion/react';

export default function ProgressBar({ value = 0, className = '', showLabel = false }) {
  const percentage = Math.min(Math.max(Math.round(value), 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs text-white/60 mb-1.5 font-medium">
          <span>Progress</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5 backdrop-blur-md border border-white/10 shadow-inner">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 via-accent-400 to-purple-500 rounded-full shadow-lg shadow-primary-500/50"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
