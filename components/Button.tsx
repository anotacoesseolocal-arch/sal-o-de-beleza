
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button' 
}) => {
  const baseStyles = 'px-6 py-3 rounded-full font-bold transition-all duration-300 transform active:scale-95 shadow-lg flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'gradient-pink text-white hover:scale-105 hover:shadow-xl',
    secondary: 'bg-gold text-white hover:bg-opacity-90',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    white: 'bg-white text-primary hover:bg-neutral border border-neutral'
  };

  return (
    <button 
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
