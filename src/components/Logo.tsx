/**
 * Logo Component - VB Groups Brand Logo
 * 
 * Reusable logo component with different variants and sizes.
 * Handles light/dark themes and responsive sizing.
 * 
 * @author VB Entreprise
 */

import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ 
  variant = 'light', 
  size = 'md', 
  className = '',
  showText = true 
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
    xl: 'h-16'
  };

  const getLogoSrc = () => {
    if (variant === 'icon') {
      return '/logo-icon.svg';
    }
    return variant === 'dark' ? '/logo-white.svg' : '/logo.svg';
  };

  const getLogoAlt = () => {
    return showText ? 'VB Groups Logo' : 'VB Groups Icon';
  };

  return (
    <img 
      src={getLogoSrc()}
      alt={getLogoAlt()}
      className={`w-auto transition-transform duration-300 hover:scale-105 ${sizeClasses[size]} ${className}`}
    />
  );
};

export default Logo; 