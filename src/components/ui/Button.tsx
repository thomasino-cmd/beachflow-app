import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'error';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const Button = ({ 
  children, 
  onClick, 
  className = '', 
  variant = 'primary',
  type = 'button',
  disabled = false
}: ButtonProps) => {
  const variants = {
    primary: 'bg-primary text-white shadow-lg active:scale-95',
    secondary: 'bg-secondary-container text-on-secondary-container shadow-sm active:scale-95',
    ghost: 'bg-surface-container-highest text-on-surface hover:bg-surface-variant active:scale-95',
    error: 'bg-red-500 text-white shadow-lg active:scale-95',
  };

  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`h-14 px-6 rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed active:scale-100 grayscale' : ''}`}
    >
      {children}
    </button>
  );
};
