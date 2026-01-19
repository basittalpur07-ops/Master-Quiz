import * as React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    glass?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, glass = false, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-xl border bg-white text-slate-950 shadow-sm dark:bg-slate-900 dark:text-slate-50 dark:border-slate-800",
                    glass && "bg-white/70 backdrop-blur-xl border-white/20 shadow-xl dark:bg-slate-900/70 dark:border-slate-800/50",
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Card.displayName = "Card";

export { Card };
