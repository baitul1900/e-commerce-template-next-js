'use client';

import React from 'react';

const Input = ({
    label,
    id,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    required = false,
    className = "",
    prefix,
    leftIcon: LeftIcon, // Extract leftIcon to prevent it from going to ...props
    readOnly = false,
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && (
                <label htmlFor={id} className="text-sm font-semibold text-forest dark:text-cream">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <div className="relative">
                {prefix && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/60 dark:text-cream/60 font-medium select-none">
                        {prefix}
                    </div>
                )}
                {LeftIcon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/60 dark:text-cream/60">
                        <LeftIcon size={18} />
                    </div>
                )}
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    readOnly={readOnly}
                    className={`
                        w-full px-4 py-3 rounded-xl border bg-white dark:bg-white/5 
                        focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all
                        ${prefix || LeftIcon ? 'pl-14' : ''}
                        ${error
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-forest/10 dark:border-white/10 focus:border-primary'
                        }
                        placeholder:text-gray-400 dark:placeholder:text-white/30 text-forest dark:text-white text-sm font-medium
                    `}
                    required={required}
                    {...props}
                />
            </div>
            {error && (
                <span className="text-xs text-red-500 font-medium">{error}</span>
            )}
        </div>
    );
};

export default Input;
