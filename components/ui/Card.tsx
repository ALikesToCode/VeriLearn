import React, { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "glass" | "flat";
    padding?: "none" | "sm" | "md" | "lg";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className = "", variant = "default", padding = "md", children, style, ...props }, ref) => {

        const variantClasses = {
            default: "bg-slate-950/80 border border-teal-400/10 shadow-[0_12px_30px_rgba(2,5,13,0.6)]",
            glass: "glass-premium",
            flat: "bg-slate-950/60 border border-white/10",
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
