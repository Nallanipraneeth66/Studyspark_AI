import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { playSound } from '../../utils/soundEngine.js';

export default function PremiumButton({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'glass' | 'success' | 'danger' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  sound = 'click',
  type = 'button',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-bold tracking-tight rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none select-none border backdrop-blur-xl shadow-md';

  const sizeStyles = {
    sm: 'h-9 px-4 py-1.5 text-xs sm:text-sm gap-2',
    md: 'h-11 px-5 py-2.5 text-sm sm:text-base gap-2.5',
    lg: 'h-12 sm:h-13 px-6 sm:px-7 py-3 text-sm sm:text-base gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary-500/85 via-primary-600/85 to-purple-600/85 text-white shadow-primary-500/25 hover:shadow-primary-500/45 border-white/25 hover:border-white/50 hover:brightness-110',
    secondary: 'bg-slate-950/65 glass text-white hover:text-white hover:bg-white/20 border-purple-500/35 hover:border-purple-400/70 shadow-purple-500/20 hover:shadow-purple-500/35',
    glass: 'glass text-white/90 hover:text-white hover:bg-white/20 border-white/20 hover:border-white/40 shadow-black/30',
    success: 'bg-gradient-to-r from-emerald-600/85 to-teal-600/85 text-white shadow-emerald-500/25 hover:shadow-emerald-500/45 border-emerald-400/40 hover:border-emerald-300',
    danger: 'bg-gradient-to-r from-rose-600/85 to-red-600/85 text-white shadow-red-500/25 hover:shadow-red-500/45 border-rose-400/40 hover:border-rose-300',
    ghost: 'glass text-white/80 hover:text-white hover:bg-white/20 border-white/15 hover:border-white/30 shadow-sm',
  };

  const widthStyle = fullWidth ? 'w-full sm:w-auto' : '';

  const handleClick = (e) => {
    if (disabled || loading) return;
    if (sound) playSound(sound);
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02, y: -1 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.97 } : undefined}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${widthStyle} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4.5 h-4.5 animate-spin shrink-0 text-white" />
      ) : Icon ? (
        <Icon className={`${size === 'sm' ? 'w-4 h-4' : 'w-4.5 h-4.5'} shrink-0`} />
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
}
