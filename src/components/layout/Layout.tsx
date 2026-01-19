import { Outlet } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Layout() {
    return (
        <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-500/30">
            <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        <div className="rounded-lg bg-indigo-600 p-1.5 text-white">
                            <BrainCircuit className="h-6 w-6" />
                        </div>
                        <span>QuizMaster</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="flex-1">
                <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </main>

            <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <div className="container mx-auto px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>© {new Date().getFullYear()} QuizMaster Education. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
