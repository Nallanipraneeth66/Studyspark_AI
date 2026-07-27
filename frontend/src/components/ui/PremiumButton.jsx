import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { playSound } from '../../utils/soundEngine.js';

export default function PremiumButton({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'danger' | 'success' | 'ghost'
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
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5 font-bold',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 border border-white/25 hover:border-white/50 backdrop-blur-xl',
    secondary: 'glass text-white/90 hover:text-white hover:bg-white/15 border-white/15 hover:border-white/35 shadow-md backdrop-blur-xl',
    danger: 'bg-gradient-to-r from-red-600/90 to-rose-600/90 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 border border-red-400/40 backdrop-blur-xl',
    success: 'bg-gradient-to-r from-emerald-600/90 to-teal-600/90 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 border border-emerald-400/40 backdrop-blur-xl',
    ghost: 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/15 backdrop-blur-md',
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
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : Icon ? (
        <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} shrink-0`} />
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
}
