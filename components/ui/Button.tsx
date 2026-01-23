import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "xl";
    isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({
        className = "",
        variant = "primary",
        size = "md",
        isLoading,
        children,
        disabled,
        style,
        ...props
    }, ref) => {

        const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400/60 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer";

        const sizeStyles = {
            sm: "px-3 py-1.5 text-sm rounded-lg",
            md: "px-5 py-2.5 text-base rounded-xl",
            lg: "px-6 py-3.5 text-lg rounded-2xl",
            xl: "px-8 py-4 text-xl rounded-2xl",
        };

        const variantStyles = {
            primary: "bg-teal-400 text-slate-950 shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:bg-teal-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.5)] hover:-translate-y-0.5 active:translate-y-0",
            secondary: "bg-slate-950/60 border border-teal-400/20 text-teal-100 hover:bg-slate-900/70 hover:text-white hover:border-teal-300/40",
            ghost: "bg-transparent text-slate-400 hover:text-teal-100 hover:bg-white/5",
            danger: "bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200 border border-red-500/20",
        };

        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
                style={style}
                {...props}
            >
                {isLoading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                )}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";
