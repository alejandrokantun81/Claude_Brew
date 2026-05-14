'use client';

import React, { useId } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  helperText,
  errorMessage,
  leftIcon,
  rightIcon,
  id: providedId,
  className = '',
  disabled,
  ...props
}: InputProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const hasError = !!errorMessage;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[#4a4a4a] leading-none"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-[#8c8c8c] pointer-events-none">
            {leftIcon}
          </span>
        )}

        <input
          id={id}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={
            hasError ? errorId : helperText ? helperId : undefined
          }
          className={[
            'w-full h-11 rounded-lg',
            'px-4',
            leftIcon ? 'pl-10' : '',
            rightIcon ? 'pr-10' : '',
            'text-base text-[#0d0d0d] placeholder:text-[#adadad]',
            'bg-white',
            'border-2 outline-none',
            'transition-all duration-200',
            hasError
              ? 'border-[#e53e3e] focus:border-[#e53e3e] focus:ring-4 focus:ring-[#e53e3e]/20'
              : 'border-[#e5e5e5] hover:border-[#8c8c8c] focus:border-[#00a84f] focus:ring-4 focus:ring-[#00a84f]/20',
            disabled
              ? 'bg-[#f5f5f5] border-[#e5e5e5] text-[#8c8c8c] cursor-not-allowed'
              : '',
            className,
          ].join(' ')}
          {...props}
        />

        {rightIcon && (
          <span className="absolute right-3 text-[#8c8c8c] pointer-events-none">
            {rightIcon}
          </span>
        )}
      </div>

      {helperText && !hasError && (
        <p id={helperId} className="text-xs text-[#6b6b6b]">
          {helperText}
        </p>
      )}
      {hasError && (
        <p id={errorId} className="text-xs text-[#e53e3e]" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
