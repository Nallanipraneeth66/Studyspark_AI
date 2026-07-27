import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Sparkles, X, Play, SlidersHorizontal, Check } from 'lucide-react';
import GlassCard from './GlassCard.jsx';
import PremiumButton from './PremiumButton.jsx';
import {
  getSoundEnabled, setSoundEnabled,
  getVolume, setVolume, playSound,
} from '../../utils/soundEngine.js';

export default function SettingsModal({ isOpen, onClose }) {
  const [soundEnabled, setSoundState] = useState(() => getSoundEnabled());
  const [vol, setVolState] = useState(() => Math.round(getVolume() * 100));
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setSoundState(getSoundEnabled());
      setVolState(Math.round(getVolume() * 100));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundState(next);
    setSoundEnabled(next);
    if (next) playSound('click');
  };

  const handleVolumeChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setVolState(val);
    setVolume(val / 100);
  };

  const handleTestSound = () => {
    playSound('correct');
  };

  const handleDone = () => {
    playSound('click');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="w-full max-w-[540px] mx-auto"
        >
          <GlassCard variant="strong" className="p-7 sm:p-9 space-y-7 border-white/20 shadow-2xl rounded-3xl relative">

            {/* Modal Header Row */}
            <div className="flex items-start justify-between gap-4 pb-2 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-primary-500/20 to-purple-500/20 text-primary-400 border border-primary-500/30">
                  <SlidersHorizontal className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">App Settings</h3>
                  <p className="text-xs sm:text-sm text-white/60 font-normal">Customize audio feedback and interface preferences</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 rounded-full glass hover:bg-white/20 text-white/60 hover:text-white transition-colors cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Settings Sections - Divided into clean card rows */}
            <div className="space-y-4">

              {/* 1. Sound Effects Toggle Row */}
              <div className="p-5 rounded-2xl glass border border-white/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary-500/15 text-primary-300 border border-primary-500/25 shrink-0">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white">Sound Effects</h4>
                    <p className="text-xs text-white/50">Audio chimes for clicks and answer feedback</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleSound}
                  className={`w-13 h-7 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 border ${
                    soundEnabled ? 'bg-primary-600 border-primary-400' : 'bg-white/10 border-white/20'
                  }`}
                >
                  <motion.div
                    animate={{ x: soundEnabled ? 22 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center text-slate-900"
                  >
                    {soundEnabled && <Check className="w-3 h-3 stroke-[3]" />}
                  </motion.div>
                </button>
              </div>

              {/* 2. Audio Volume Slider Control Row */}
              <div className="p-5 rounded-2xl glass border border-white/15 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-primary-400" />
                    <span>Audio Volume</span>
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-primary-300 px-2 py-0.5 rounded-md bg-primary-500/15 border border-primary-500/25">
                      {vol}%
                    </span>

                    {soundEnabled && (
                      <button
                        type="button"
                        onClick={handleTestSound}
                        className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 text-white/90 border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                        <span>Test Sound</span>
                      </button>
                    )}
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={vol}
                  onChange={handleVolumeChange}
                  disabled={!soundEnabled}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/15 accent-primary-500 disabled:opacity-40 disabled:cursor-not-allowed"
                />
              </div>

              {/* 3. Liquid Animations Toggle Row */}
              <div className="p-5 rounded-2xl glass border border-white/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/25 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white">Liquid Animations</h4>
                    <p className="text-xs text-white/50">GPU accelerated glass transitions & motion</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAnimationsEnabled(!animationsEnabled)}
                  className={`w-13 h-7 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 border ${
                    animationsEnabled ? 'bg-purple-600 border-purple-400' : 'bg-white/10 border-white/20'
                  }`}
                >
                  <motion.div
                    animate={{ x: animationsEnabled ? 22 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center text-slate-900"
                  >
                    {animationsEnabled && <Check className="w-3 h-3 stroke-[3]" />}
                  </motion.div>
                </button>
              </div>

            </div>

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <PremiumButton
                variant="ghost"
                size="md"
                className="px-6 py-2.5 font-bold"
                onClick={onClose}
              >
                Cancel
              </PremiumButton>

              <PremiumButton
                variant="primary"
                size="md"
                className="px-7 py-2.5 font-bold shadow-lg shadow-primary-500/25"
                onClick={handleDone}
              >
                Done
              </PremiumButton>
            </div>

          </GlassCard>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
