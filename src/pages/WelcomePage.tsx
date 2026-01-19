import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';

export function WelcomePage() {
    const [name, setName] = useState('');
    const navigate = useNavigate();
    // We don't save name to store yet, we pass it to selection or save it here. 
    // Let's pass it via state or just assume we'll save it later.
    // Actually, better to save it in a temporary local state or just pass it as query param? 
    // Store is better. But store 'config' expects full config.
    // Let's just navigate to /select with state.

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        navigate('/select', { state: { userName: name } });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-6">
                        <GraduationCap className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h1 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
                        Welcome to QuizMaster
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Your journey to excellence starts here. Challenge yourself with our curriculum-aligned quizzes.
                    </p>
                </div>

                <Card glass className="p-8">
                    <form onSubmit={handleStart} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Enter your full name to begin
                            </label>
                            <Input
                                id="name"
                                placeholder="e.g. Ali Khan"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="h-12 text-lg"
                                autoFocus
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-lg"
                            disabled={!name.trim()}
                        >
                            Get Started <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
}
