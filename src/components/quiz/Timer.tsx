import { useEffect } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useQuizStore } from '../../store/useQuizStore';

export function Timer() {
    const timeRemaining = useQuizStore((s) => s.timeRemaining);
    const tickTimer = useQuizStore((s) => s.tickTimer);
    const isQuizActive = useQuizStore((s) => s.isQuizActive);
    const isQuizCompleted = useQuizStore((s) => s.isQuizCompleted);

    useEffect(() => {
        if (!isQuizActive || isQuizCompleted) return;

        const interval = setInterval(() => {
            tickTimer();
        }, 1000);

        return () => clearInterval(interval);
    }, [isQuizActive, isQuizCompleted, tickTimer]);

    const formatTime = (seconds: number) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };

    const isLow = timeRemaining < 300; // Less than 5 mins
    const isCritical = timeRemaining < 60; // Less than 1 min

    return (
        <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold border transition-colors",
            isCritical ? "text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400" :
                isLow ? "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400" :
                    "text-slate-700 bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
        )}>
            <Clock className={cn("w-5 h-5", (isLow || isCritical) && "animate-pulse")} />
            <span>{formatTime(timeRemaining)}</span>
        </div>
    );
}
