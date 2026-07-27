import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Sparkles, Sliders, Volume2, VolumeX } from 'lucide-react';
import PremiumButton from './PremiumButton.jsx';
import SettingsModal from './SettingsModal.jsx';
import { getSoundEnabled, setSoundEnabled, playSound } from '../../utils/soundEngine.js';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => !getSoundEnabled());

  const handleToggleMute = () => {
    const nextMuteState = !isMuted;
    setIsMuted(nextMuteState);
    setSoundEnabled(!nextMuteState);
    if (!nextMuteState) playSound('click');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[64px] px-4 backdrop-blur-xl bg-[#040612]/85 border-b border-white/10 flex items-center shadow-lg">
        {/* Centered 1200px max-width container so controls move inward from the right screen edge */}
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo - Left */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-500 to-purple-600 shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight">
                <span className="gradient-text">StudySpark</span>
                <span className="text-white"> AI</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-500/15 text-primary-300 border border-primary-500/25">
                PRO
              </span>
            </div>
          </div>

          {/* Action Controls - Comfortably Indented Inward */}
          <div className="flex items-center gap-3">
            {location.pathname !== '/' && (
              <PremiumButton variant="ghost" size="sm" onClick={() => navigate('/')}>
                New Study
              </PremiumButton>
            )}

            {/* Quick Mute Button */}
            <button
              onClick={handleToggleMute}
              className={`p-2.5 rounded-full glass hover:bg-white/20 transition-all cursor-pointer shadow-md ${
                isMuted ? 'text-red-400 bg-red-500/15 border-red-500/30' : 'text-white/80 hover:text-white'
              }`}
              title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
            </button>

            {/* Settings Trigger */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2.5 rounded-full glass hover:bg-white/20 text-white/80 hover:text-white transition-all cursor-pointer shadow-md"
              title="Settings"
            >
              <Sliders className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </>
  );
}
