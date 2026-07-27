import { motion } from 'motion/react';

export default function GlassCard({
  children,
  className = '',
  variant = 'default', // 'default' | 'strong' | 'glow' | 'subtle'
  hover = false,
  onClick,
  ...props
}) {
  const variantStyles = {
    default: 'glass',
    strong: 'glass-strong',
    glow: 'glass glass-glow border-primary-500/30',
    subtle: 'bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl',
  };

  const Component = hover || onClick ? motion.div : 'div';

  const motionProps = hover || onClick ? {
    whileHover: { y: -4, scale: 1.005, transition: { duration: 0.2 } },
    whileTap: onClick ? { scale: 0.99 } : undefined,
  } : {};

  return (
    <Component
      onClick={onClick}
      className={`${variantStyles[variant] || variantStyles.default} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
