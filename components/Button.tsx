import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold rounded-xl transition-all transform active:scale-95 shadow-[0_4px_0_0_rgba(0,0,0,0.2)] active:shadow-none translate-y-0 active:translate-y-1";
  
  const variants = {
    primary: "bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700",
    secondary: "bg-amber-400 hover:bg-amber-300 text-amber-900 border-b-4 border-amber-600",
    danger: "bg-rose-500 hover:bg-rose-400 text-white border-b-4 border-rose-700",
    outline: "bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-300 border-b-4"
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-6 py-3 text-lg",
    lg: "px-8 py-4 text-2xl"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};