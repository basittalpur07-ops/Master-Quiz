import * as React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = 'default', children, ...props }, ref) => {
        const variants = {
            default: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
            success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
            warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
            danger: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
            info: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400",
        };

        return (
            <span
                ref={ref}
                className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </span>
        );
    }
);
Badge.displayName = "Badge";

export { Badge };
