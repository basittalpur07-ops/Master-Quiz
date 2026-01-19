import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ProgressBarProps {
    value: number; // 0 to 100
    max?: number;
    className?: string;
}

export function ProgressBar({ value, max = 100, className }: ProgressBarProps) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800", className)}>
            <motion.div
                className="h-full bg-indigo-600 dark:bg-indigo-400"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            />
        </div>
    );
}
