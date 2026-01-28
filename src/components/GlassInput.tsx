import type { ReactNode } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

interface GlassInputProps {
  icon?: ReactNode;
  placeholder?: string;
  type?: string;
  register?: UseFormRegisterReturn;
  className?: string;
  containerClassName?: string;
  rows?: number;
  error?: string;
}

export const GlassInput = ({
  icon,
  placeholder,
  type = 'text',
  register,
  className = '',
  containerClassName = '',
  rows,
  error,
}: GlassInputProps) => {
  const isTextarea = rows !== undefined;

  const baseInputClasses = 'flex-1 bg-transparent border-none focus:outline-none text-white placeholder-white/60';

  return (
    <div className={containerClassName}>
      <div className={`flex items-start px-4 py-3 bg-black/30 backdrop-blur-md border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 transition-all transform-gpu ${className}`}>
        {icon && (
          <div className="mt-0.5 mr-3 text-white/60 shrink-0">
            {icon}
          </div>
        )}
        {isTextarea ? (
          <textarea
            {...register}
            rows={rows}
            placeholder={placeholder}
            className={`${baseInputClasses} resize-none`}
          />
        ) : (
          <input
            {...register}
            type={type}
            placeholder={placeholder}
            className={baseInputClasses}
          />
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-300">{error}</p>
      )}
    </div>
  );
};
