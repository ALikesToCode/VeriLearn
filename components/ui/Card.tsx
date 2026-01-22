import React, { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "glass" | "flat";
    padding?: "none" | "sm" | "md" | "lg";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className = "", variant = "default", padding = "md", children, style, ...props }, ref) => {

        const variantClasses = {
            default: "bg-slate-900 border border-white/10 shadow-xl",
            glass: "glass-premium",
            flat: "bg-slate-800/50 border border-white/5",
        };

        const paddingClasses = {
            none: "p-0",
            sm: "p-4",
            md: "p-6",
            lg: "p-8",
        };

        return (
            <div
                ref={ref}
                className={`rounded-2xl overflow-hidden ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
                style={style}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = "Card";
