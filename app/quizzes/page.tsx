'use client';

import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/progress-bar';
import { quizzes, achievements } from '@/lib/data/index';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function QuizzesPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const quiz = quizzes[1]; // Use the interactive quiz

  const handleAnswer = (option: string) => {
    setSelected(option);
  };

  const handleSubmit = () => {
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold">Quizzes & Assessments</h1>
            <p className="text-xs text-muted-foreground">Test your knowledge and track progress</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Quiz in Progress */}
              <div className="bg-card rounded-lg p-5 border border-border mb-8">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-sm font-bold">OWASP Top 10</h2>
                  <span className="text-xs text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    7:45
                  </span>
                </div>

                <ProgressBar
                  value={Math.round(((currentQuestion + 1) / 4) * 100)}
                  label={`Question ${currentQuestion + 1} of 4`}
                />

                {/* Question */}
                <div className="mt-8 mb-8">
                  <h3 className="text-lg font-semibold mb-6">
                    {quiz.options ? quiz.options[currentQuestion]?.label || 'Question ' + (currentQuestion + 1) : ''}
                  </h3>

                  {/* Options */}
                  <div className="space-y-3">
                    {['a', 'b', 'c', 'd'].map((option, idx) => {
                      const isSelected = selected === option;
                      const isCorrect = option === quiz.correct;
                      const showCorrect = showResult && isCorrect;
                      const showWrong = showResult && isSelected && option !== quiz.correct;

                      return (
                        <button
                          key={option}
                          onClick={() => !showResult && handleAnswer(option)}
                          disabled={showResult}
                          className={`w-full text-left p-4 rounded-lg border transition-colors ${
                            isSelected
                              ? showCorrect
                                ? 'border-green-500 bg-green-500/10'
                                : showWrong
                                  ? 'border-destructive bg-destructive/10'
                                  : 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded border flex items-center justify-center text-xs font-bold ${
                              isSelected
                                ? 'bg-primary border-primary text-white'
                                : 'border-muted-foreground'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <span>{`Option ${String.fromCharCode(65 + idx)}`}</span>
                            {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                            {showWrong && <AlertCircle className="w-5 h-5 text-destructive ml-auto" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Result */}
                {showResult && (
                  <div className={`p-4 rounded-lg mb-6 ${
                    selected === quiz.correct
                      ? 'bg-green-500/10 border border-green-500/50'
                      : 'bg-destructive/10 border border-destructive/50'
                  }`}>
                    <p className={`${
                      selected === quiz.correct
                        ? 'text-green-400'
                        : 'text-destructive'
                    } font-medium`}>
                      {selected === quiz.correct ? '✓ Correct!' : '✗ Incorrect'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      The correct answer is C. Dictionary Attack is a type of password attack.
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-4">
                  {!showResult ? (
                    <Button
                      onClick={handleSubmit}
                      disabled={!selected}
                    >
                      Submit Answer
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNext}
                      disabled={currentQuestion === 3}
                    >
                      {currentQuestion === 3 ? 'Quiz Complete' : 'Next Question'}
                    </Button>
                  )}
                </div>
              </div>

              {/* All Quizzes */}
              <h3 className="text-lg font-bold mb-4">Recent Quizzes</h3>
              <div className="space-y-4">
                {quizzes.map((q) => (
                  <div
                    key={q.id}
                    className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{q.title}</h4>
                        <p className="text-sm text-muted-foreground">{q.questions} questions • {q.time}</p>
                      </div>
                      {q.score && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{q.score}%</p>
                          <p className="text-xs text-muted-foreground">Completed</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar - Achievements */}
            <div className="bg-card rounded-lg p-6 border border-border h-fit">
              <h3 className="font-semibold mb-4">Your Achievements</h3>
              <div className="grid grid-cols-2 gap-3">
                {achievements.slice(0, 4).map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`text-center p-3 rounded-lg border ${
                      achievement.earned
                        ? 'bg-primary/10 border-primary/50'
                        : 'bg-muted/30 border-muted opacity-50'
                    }`}
                  >
                    <span className="text-2xl block mb-2">{achievement.icon}</span>
                    <p className="text-xs font-medium line-clamp-2">{achievement.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
