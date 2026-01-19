import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store/useQuizStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Trophy, Home, RefreshCw, XCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function ResultPage() {
    const navigate = useNavigate();
    const {
        config, score, questions, isQuizCompleted,
        resetQuiz
    } = useQuizStore();

    useEffect(() => {
        if (!isQuizCompleted || !config) {
            navigate('/');
        }
    }, [isQuizCompleted, config, navigate]);

    if (!config || !isQuizCompleted) return null;

    const totalQuestions = questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Grading logic
    let grade = 'F';
    let message = 'Keep practicing!';
    let color = 'text-red-500';

    if (percentage >= 90) { grade = 'A+'; message = 'Outstanding Performance!'; color = 'text-emerald-500'; }
    else if (percentage >= 80) { grade = 'A'; message = 'Excellent Work!'; color = 'text-emerald-500'; }
    else if (percentage >= 70) { grade = 'B'; message = 'Good Job!'; color = 'text-indigo-500'; }
    else if (percentage >= 60) { grade = 'C'; message = 'Fair Effort.'; color = 'text-amber-500'; }
    else if (percentage >= 50) { grade = 'D'; message = 'Needs Improvement.'; color = 'text-amber-600'; }

    const handleHome = () => {
        resetQuiz();
        navigate('/');
    };

    const handleRetake = () => {
        // Retake same settings? Or just go to select? 
        // Requirement says "Retake" but usually that means same config. 
        // The store's resetQuiz clears config. 
        // Let's go to selection with same name.
        const name = config.userName;
        resetQuiz();
        navigate('/select', { state: { userName: name } });
    };

    return (
        <div className="max-w-3xl mx-auto py-12">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <Card glass className="text-center p-12 mb-8 relative overflow-hidden">
                    {percentage >= 70 && (
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                    )}

                    <div className="mb-6 flex justify-center">
                        <div className={`p-6 rounded-full bg-slate-50 dark:bg-slate-800 ${color} bg-opacity-20`}>
                            <Trophy className={`w-16 h-16 ${color}`} />
                        </div>
                    </div>

                    <h1 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-2">
                        {message}
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">
                        You scored <span className="font-bold text-slate-900 dark:text-white">{score}</span> out of <span className="font-bold text-slate-900 dark:text-white">{totalQuestions}</span>
                    </p>

                    <div className="text-6xl font-black tracking-tighter text-slate-900 dark:text-white mb-2">
                        {percentage}%
                    </div>
                    <div className={`text-xl font-bold ${color} mb-8`}>
                        Grade: {grade}
                    </div>

                    <div className="grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-8">
                        <div>
                            <div className="flex items-center justify-center gap-2 text-emerald-600 mb-1">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="font-semibold">Correct</span>
                            </div>
                            <span className="text-2xl font-bold dark:text-white">{score}</span>
                        </div>
                        <div>
                            <div className="flex items-center justify-center gap-2 text-red-500 mb-1">
                                <XCircle className="w-5 h-5" />
                                <span className="font-semibold">Incorrect</span>
                            </div>
                            <span className="text-2xl font-bold dark:text-white">{totalQuestions - score}</span>
                        </div>
                        <div>
                            <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
                                <AlertCircle className="w-5 h-5" />
                                <span className="font-semibold">Total</span>
                            </div>
                            <span className="text-2xl font-bold dark:text-white">{totalQuestions}</span>
                        </div>
                    </div>
                </Card>

                <div className="flex gap-4 justify-center">
                    <Button variant="outline" size="lg" onClick={handleHome}>
                        <Home className="mr-2 w-5 h-5" /> Home
                    </Button>
                    <Button variant="primary" size="lg" onClick={handleRetake}>
                        <RefreshCw className="mr-2 w-5 h-5" /> Retake Quiz
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}
