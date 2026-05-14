'use client';

import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-[#00a84f] text-white',
    'hover:bg-[#00c959]',
    'active:bg-[#008a40]',
    'shadow-[0_4px_12px_rgb(0,168,79,0.30)]',
    'hover:shadow-[0_8px_24px_rgb(0,168,79,0.35)]',
    'focus-visible:ring-[#00a84f]',
    'rounded-full',
  ].join(' '),

  secondary: [
    'bg-transparent text-[#0d0d0d]',
    'border-2 border-[#0d0d0d]',
    'hover:shadow-[3px_3px_0px_0px_#0d0d0d]',
    'active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
    'focus-visible:ring-[#0d0d0d]',
    'rounded-md',
  ].join(' '),

  accent: [
    'bg-[#ffd600] text-[#0d0d0d]',
    'hover:bg-[#ffe000]',
    'hover:shadow-[3px_3px_0px_0px_#0d0d0d]',
    'active:bg-[#f5c800]',
    'focus-visible:ring-[#ffd600]',
    'rounded-full',
  ].join(' '),

  ghost: [
    'bg-transparent text-[#00a84f]',
    'hover:bg-[#e6fff0]',
    'active:bg-[#b3ffd4]',
    'focus-visible:ring-[#00a84f]',
    'rounded-full',
  ].join(' '),

  danger: [
    'bg-[#e53e3e] text-white',
    'hover:opacity-90',
    'active:opacity-80',
    'focus-visible:ring-[#e53e3e]',
    'rounded-full',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-sm gap-1.5',
  md: 'h-11 px-6 text-base gap-2',
  lg: 'h-[52px] px-8 text-lg gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base = [
    'inline-flex items-center justify-center',
    'font-semibold',
    'transition-all duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    'select-none',
  ].join(' ');

  return (
    <button
      disabled={disabled || isLoading}
      className={[
        base,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
