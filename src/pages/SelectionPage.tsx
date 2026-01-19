import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuizStore } from '../store/useQuizStore';
import { GRADES, SUBJECTS, DIFFICULTIES } from '../data/subjects';
import { generateQuestions } from '../data/questionGenerator';
import { type Difficulty, type GradeLevel, type Subject } from '../types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ArrowRight, BookOpen, Layers, BarChart3 } from 'lucide-react';

export function SelectionPage() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const startQuiz = useQuizStore((s) => s.startQuiz);

    const [grade, setGrade] = useState<GradeLevel | null>(null);
    const [subject, setSubject] = useState<Subject | null>(null);
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // If no name, go back
    if (!state?.userName) {
        // In a real effect we'd navigate back, but for render let's just show simple fallback or redirect logic
        // We'll trust the user flow for now or add useEffect
    }

    const handleStartQuiz = async () => {
        if (!grade || !subject || !difficulty) return;

        setIsGenerating(true);

        // Simulate a small delay for "generating" feel (and to allow UI to update)
        await new Promise(resolve => setTimeout(resolve, 800));

        const questions = generateQuestions(grade, subject, difficulty);

        startQuiz(
            {
                userName: state.userName,
                grade,
                subject,
                difficulty
            },
            questions
        );

        setIsGenerating(false);
        navigate('/quiz');
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">
                    Configure Your Quiz
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Hello, <span className="font-semibold text-indigo-600 dark:text-indigo-400">{state?.userName || 'Student'}</span>! Select your preferences below.
                </p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-8"
            >
                {/* Grade Selection */}
                <motion.section variants={item}>
                    <div className="flex items-center gap-2 mb-4">
                        <Layers className="w-5 h-5 text-indigo-500" />
                        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Select Grade</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                        {GRADES.map((g) => (
                            <button
                                key={g}
                                onClick={() => setGrade(g)}
                                className={`p-3 rounded-lg text-sm font-medium transition-all border ${grade === g
                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </motion.section>

                {/* Subject Selection */}
                <motion.section variants={item}>
                    <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="w-5 h-5 text-pink-500" />
                        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Select Subject</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {SUBJECTS.map((s) => (
                            <Card
                                key={s}
                                glass={subject !== s}
                                onClick={() => setSubject(s)}
                                className={`cursor-pointer p-4 transition-all hover:scale-[1.02] border-2 ${subject === s
                                    ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20'
                                    : 'border-transparent hover:border-slate-200 dark:hover:border-slate-700'
                                    }`}
                            >
                                <div className="font-semibold text-slate-900 dark:text-white">{s}</div>
                            </Card>
                        ))}
                    </div>
                </motion.section>

                {/* Difficulty Selection */}
                <motion.section variants={item}>
                    <div className="flex items-center gap-2 mb-4">
                        <BarChart3 className="w-5 h-5 text-emerald-500" />
                        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Select Difficulty</h2>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        {DIFFICULTIES.map((d) => (
                            <button
                                key={d}
                                onClick={() => setDifficulty(d)}
                                className={`px-6 py-3 rounded-xl font-medium transition-all border-2 ${difficulty === d
                                    ? d === 'Easy' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300'
                                        : d === 'Medium' ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300'
                                            : 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-300'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                </motion.section>

                {/* Action Bar */}
                <motion.div variants={item} className="pt-8 flex justify-end">
                    <Button
                        size="lg"
                        onClick={handleStartQuiz}
                        disabled={!grade || !subject || !difficulty}
                        isLoading={isGenerating}
                        className="w-full sm:w-auto min-w-[200px]"
                    >
                        Start Quiz <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </motion.div>
            </motion.div>
        </div>
    );
}
