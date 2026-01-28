import type { ReactNode } from 'react';

interface GlassButtonProps {
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'pill';
}

export const GlassButton = ({
  onClick,
  type = 'button',
  children,
  icon,
  className = '',
  disabled = false,
  variant = 'default',
}: GlassButtonProps) => {
  const baseClasses = 'py-3 px-6 bg-white/20 hover:bg-white/25 shadow-lg transition-all font-medium border border-white/30 hover:border-white/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = variant === 'pill' ? 'rounded-full' : 'rounded-lg';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
};
