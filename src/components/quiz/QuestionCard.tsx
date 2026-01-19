import { motion } from 'framer-motion';
import type { Question } from '../../types';
import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';

interface QuestionCardProps {
    question: Question;
    selectedOptionIndex?: number;
    onSelectOption: (index: number) => void;
}

export function QuestionCard({ question, selectedOptionIndex, onSelectOption }: QuestionCardProps) {
    return (
        <div className="w-full">
            <Card glass className="p-6 sm:p-8 mb-6">
                <h3 className="text-xl sm:text-2xl font-medium text-slate-900 dark:text-white leading-relaxed">
                    {question.text}
                </h3>
            </Card>

            <div className="grid gap-4">
                {question.options.map((option, index) => {
                    const isSelected = selectedOptionIndex === index;
                    return (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => onSelectOption(index)}
                            className={cn(
                                "w-full text-left p-4 sm:p-5 rounded-xl border-2 transition-all flex items-center gap-4 group",
                                isSelected
                                    ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-500"
                                    : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                            )}
                        >
                            <div className={cn(
                                "flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-bold transition-colors",
                                isSelected
                                    ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500"
                                    : "border-slate-300 text-slate-500 group-hover:border-indigo-400 group-hover:text-indigo-500 dark:border-slate-600 dark:text-slate-400"
                            )}>
                                {String.fromCharCode(65 + index)}
                            </div>
                            <span className={cn(
                                "text-lg",
                                isSelected ? "font-medium text-indigo-900 dark:text-indigo-100" : "text-slate-700 dark:text-slate-300"
                            )}>
                                {option}
                            </span>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
