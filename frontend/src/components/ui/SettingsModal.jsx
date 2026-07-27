import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, VolumeX, Sparkles, Sliders, Check, Play } from 'lucide-react';
import GlassCard from './GlassCard.jsx';
import PremiumButton from './PremiumButton.jsx';
import { getSoundEnabled, setSoundEnabled, getVolume, setVolume, playSound } from '../../utils/soundEngine.js';

export default function SettingsModal({ isOpen, onClose }) {
  const [sound, setSound] = useState(() => getSoundEnabled());
  const [vol, setVol] = useState(() => Math.round(getVolume() * 100));
  const [animations, setAnimations] = useState(true);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSoundToggle = () => {
    const nextState = !sound;
    setSound(nextState);
    setSoundEnabled(nextState);
    if (nextState) playSound('click');
  };

  const handleVolumeChange = (e) => {
    const newVol = parseInt(e.target.value);
    setVol(newVol);
    setVolume(newVol / 100);
  };

  const handleTestSound = () => {
    playSound('correct');
  };

  const handleSave = () => {
    setSavedMessage(true);
    setTimeout(() => {
      setSavedMessage(false);
      onClose();
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-lg mx-auto"
          >
            <GlassCard variant="strong" className="p-6 sm:p-7 space-y-6 shadow-2xl border-white/20">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary-500/20 text-primary-400 border border-primary-500/30">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">App Settings</h3>
                    <p className="text-xs text-white/60 mt-0.5">Customize sound & UI preferences</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preferences List */}
              <div className="space-y-4">
                {/* Sound FX Toggle */}
                <div className="p-4 rounded-xl glass flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {sound ? <Volume2 className="w-5 h-5 text-primary-400 shrink-0" /> : <VolumeX className="w-5 h-5 text-white/40 shrink-0" />}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">Sound Effects</p>
                      <p className="text-xs text-white/60 truncate">Audio feedback for clicks & answers</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSoundToggle}
                    className={`w-12 h-6 rounded-full transition-colors relative shrink-0 cursor-pointer ${sound ? 'bg-primary-500' : 'bg-white/20'}`}
                  >
                    <motion.div
                      animate={{ x: sound ? 26 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5"
                    />
                  </button>
                </div>

                {/* Volume Slider Section */}
                {sound && (
                  <div className="p-4 rounded-xl glass space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-white/80">Audio Volume</span>
                      <div className="flex items-center gap-2">
                        <span className="text-primary-300 font-bold">{vol}%</span>
                        <button
                          type="button"
                          onClick={handleTestSound}
                          className="px-2.5 py-1 rounded-lg bg-primary-500/20 text-primary-300 hover:bg-primary-500/30 text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer border border-primary-500/30"
                        >
                          <Play className="w-3 h-3 fill-primary-300" /> Test Sound
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={vol}
                      onChange={handleVolumeChange}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                  </div>
                )}

                {/* Animations Toggle */}
                <div className="p-4 rounded-xl glass flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">Liquid Animations</p>
                      <p className="text-xs text-white/60 truncate">60 FPS glass transitions</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnimations(!animations)}
                    className={`w-12 h-6 rounded-full transition-colors relative shrink-0 cursor-pointer ${animations ? 'bg-purple-500' : 'bg-white/20'}`}
                  >
                    <motion.div
                      animate={{ x: animations ? 26 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5"
                    />
                  </button>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
                <PremiumButton variant="ghost" size="sm" onClick={onClose}>
                  Cancel
                </PremiumButton>
                <PremiumButton variant="primary" size="sm" onClick={handleSave} icon={savedMessage ? Check : undefined}>
                  {savedMessage ? 'Saved!' : 'Done'}
                </PremiumButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
