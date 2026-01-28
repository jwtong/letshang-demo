import type { ReactNode } from 'react';

interface DynamicBackgroundProps {
  children: ReactNode;
  backgroundColors: {
    primary: string;
    secondary: string;
  };
  backgroundImage: string | null;
}

export const DynamicBackground = ({ children, backgroundColors, backgroundImage }: DynamicBackgroundProps) => {
  return (
    <div
      className="min-h-screen py-12 transition-colors duration-1000"
      style={{
        background: backgroundImage
          ? `url(${backgroundImage})`
          : `linear-gradient(to bottom, ${backgroundColors.primary} 0%, ${backgroundColors.secondary} 30%)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {children}
    </div>
  );
};
