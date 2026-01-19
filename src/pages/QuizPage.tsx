import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store/useQuizStore';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Timer } from '../components/quiz/Timer';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

export function QuizPage() {
    const navigate = useNavigate();
    const {
        config, questions, currentQuestionIndex, answers,
        nextQuestion, prevQuestion, submitAnswer, completeQuiz,
        isQuizCompleted
    } = useQuizStore();

    useEffect(() => {
        // Redirect if no config (page refresh without saving state)
        // In a real app we'd persist to localStorage
        if (!config || questions.length === 0) {
            navigate('/');
        }
    }, [config, questions, navigate]);

    useEffect(() => {
        if (isQuizCompleted) {
            navigate('/result');
        }
    }, [isQuizCompleted, navigate]);

    if (!config || questions.length === 0) return null;

    const currentDetails = questions[currentQuestionIndex];
    const totalQuestions = questions.length;
    // Actually, standard progress bar usually shows position, not completion count
    const positionProgress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    const handleOptionSelect = (index: number) => {
        if (currentDetails) {
            submitAnswer(currentDetails.id, index);
        }
    };

    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

    return (
        <div className="max-w-5xl mx-auto pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            Question {currentQuestionIndex + 1} of {totalQuestions}
                        </span>
                        <Badge variant="info">{config.subject}</Badge>
                        <Badge variant="warning">{config.difficulty}</Badge>
                    </div>
                    <ProgressBar value={positionProgress} className="w-full sm:w-64" />
                </div>

                <Timer />
            </div>

            {/* Main Question Area */}
            <div className="min-h-[400px]">
                {currentDetails && (
                    <QuestionCard
                        question={currentDetails}
                        selectedOptionIndex={answers[currentDetails.id]}
                        onSelectOption={handleOptionSelect}
                    />
                )}
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <Button
                    variant="outline"
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0}
                >
                    <ChevronLeft className="mr-2 w-4 h-4" /> Previous
                </Button>

                <div className="flex gap-3">
                    {/* Jump to Unanswered logic could go here */}

                    {isLastQuestion ? (
                        <Button
                            variant="primary"
                            className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                            onClick={() => completeQuiz()}
                        >
                            Finish Quiz <CheckCircle2 className="ml-2 w-4 h-4" />
                        </Button>
                    ) : (
                        <Button
                            variant="primary"
                            onClick={nextQuestion}
                        >
                            Next <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Auto-save indicator */}
            <div className="text-center mt-4">
                <span className="text-xs text-slate-400 flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Answers auto-saved
                </span>
            </div>
        </div>
    );
}
