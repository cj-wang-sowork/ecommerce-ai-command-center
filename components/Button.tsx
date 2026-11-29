import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-serif font-medium transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed border";
  
  const variants = {
    // Solid Black
    primary: "bg-ink text-paper border-ink hover:bg-gray-800 hover:border-gray-800 active:translate-y-[1px] shadow-monocle-sm hover:shadow-none",
    // Outline Black
    secondary: "bg-transparent text-ink border-ink hover:bg-stone active:translate-y-[1px]",
    // White background with border
    outline: "bg-white text-ink border-ink hover:bg-gray-50",
    // Ghost
    ghost: "text-gray-500 border-transparent hover:text-ink hover:bg-stone/30"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};