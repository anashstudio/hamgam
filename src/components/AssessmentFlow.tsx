import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AssessmentOption, AssessmentQuestion } from '../types';
import { toFaNum } from '../utils/persian';

interface AssessmentFlowProps {
  mode: 'initial' | 'reassessment';
  questions: AssessmentQuestion[];
  onComplete: (selectedOptions: AssessmentOption[]) => void;
  onCancel?: () => void;
  onPlayStepSound: () => void;
}

export const AssessmentFlow: React.FC<AssessmentFlowProps> = ({
  mode,
  questions,
  onComplete,
  onCancel,
  onPlayStepSound,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AssessmentOption[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const currentQuestion = questions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleSelectOption = (option: AssessmentOption) => {
    if (selectedId) return;
    setSelectedId(option.id);
    onPlayStepSound();

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = option;

    window.setTimeout(() => {
      setAnswers(nextAnswers);
      setSelectedId(null);
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        onComplete(nextAnswers);
      }
    }, 180);
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="min-h-[44px] px-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 text-xs font-medium transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{currentIndex === 0 ? 'بازگشت' : 'سوال قبلی'}</span>
          </button>

          <div className="text-center">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              {mode === 'initial' ? 'ارزیابی اولیه شخصیت' : 'ارزیابی مجدد رشد شخصیت'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              موقعیت {toFaNum(currentIndex + 1)} از {toFaNum(questions.length)}
            </p>
          </div>

          <div className="min-w-[44px] text-left text-xs font-bold text-brand-700 dark:text-brand-400 tabular-nums">
            {toFaNum(progressPercent)}٪
          </div>
        </div>
        <div className="w-full h-1 bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-brand-600 transition-all duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-10 flex flex-col justify-center">
        <div className="space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">
              {currentQuestion.contextLabel}
            </p>
            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
              {currentQuestion.scenario}
            </h2>
          </div>

          <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.scenario}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected =
                selectedId === option.id || answers[currentIndex]?.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className={`w-full min-h-[68px] p-4 rounded-2xl border text-right flex items-start justify-between gap-3 transition-all duration-150 active:scale-[0.99] ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/75 dark:bg-brand-950/40 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold tabular-nums ${
                        isSelected
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {toFaNum(idx + 1)}
                    </span>
                    <div>
                      <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                        {option.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {option.subtext}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 dark:text-brand-400 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
