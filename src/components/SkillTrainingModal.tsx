import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Target,
  X,
} from 'lucide-react';
import { DialogueChoice, SoftSkillModule, TraitScores } from '../types';
import { toFaNum } from '../utils/persian';

interface SkillTrainingModalProps {
  skill: SoftSkillModule;
  initialMode?: 'lesson' | 'simulator' | 'practice';
  isLessonCompleted: boolean;
  isSimulatorCompleted: boolean;
  savedQuestReflection?: string;
  onClose: () => void;
  onCompleteLesson: (skillId: string) => void;
  onCompleteSimulator: (
    skillId: string,
    earnedXp: number,
    traitBoosts: Partial<TraitScores>,
    bestCombo: number
  ) => void;
  onCompleteQuest: (skillId: string, reflection: string) => void;
  onPlaySound: (type: 'tap' | 'success' | 'warning' | 'step') => void;
}

export const SkillTrainingModal: React.FC<SkillTrainingModalProps> = ({
  skill,
  initialMode = 'lesson',
  isLessonCompleted,
  isSimulatorCompleted,
  savedQuestReflection,
  onClose,
  onCompleteLesson,
  onCompleteSimulator,
  onCompleteQuest,
  onPlaySound,
}) => {
  const [activeTab, setActiveTab] = useState<'lesson' | 'simulator' | 'practice'>(
    initialMode
  );
  const [conceptViewMode, setConceptViewMode] = useState<Record<string, 'pro' | 'mistake'>>({});

  const [simStepIdx, setSimStepIdx] = useState(0);
  const [meters, setMeters] = useState({ empathy: 55, clarity: 55, composure: 55 });
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [accumulatedBoosts, setAccumulatedBoosts] = useState<Partial<TraitScores>>({});
  const [selectedChoice, setSelectedChoice] = useState<DialogueChoice | null>(null);
  const [simFinished, setSimFinished] = useState(false);
  const [reflection, setReflection] = useState(savedQuestReflection || '');

  const currentDialogue = skill.dialogueSteps[simStepIdx];

  const handleToggleConceptMode = (conceptId: string, mode: 'pro' | 'mistake') => {
    onPlaySound('tap');
    setConceptViewMode((prev) => ({ ...prev, [conceptId]: mode }));
  };

  const handleSelectDialogueChoice = (choice: DialogueChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);

    const nextMeters = {
      empathy: Math.max(10, Math.min(100, meters.empathy + choice.meterDeltas.empathy)),
      clarity: Math.max(10, Math.min(100, meters.clarity + choice.meterDeltas.clarity)),
      composure: Math.max(10, Math.min(100, meters.composure + choice.meterDeltas.composure)),
    };
    setMeters(nextMeters);

    const nextCombo = choice.quality === 'optimal' ? combo + 1 : 0;
    const updatedBest = Math.max(bestCombo, nextCombo);
    setCombo(nextCombo);
    setBestCombo(updatedBest);

    const comboBonus = nextCombo > 1 ? 10 : 0;
    setEarnedXp((prev) => prev + choice.xp + comboBonus);

    const nextBoosts: Partial<TraitScores> = { ...accumulatedBoosts };
    (Object.keys(choice.traitBoost) as Array<keyof TraitScores>).forEach((k) => {
      nextBoosts[k] = (nextBoosts[k] ?? 0) + (choice.traitBoost[k] ?? 0);
    });
    setAccumulatedBoosts(nextBoosts);

    if (choice.quality === 'optimal') {
      onPlaySound('success');
    } else if (choice.quality === 'poor') {
      onPlaySound('warning');
    } else {
      onPlaySound('step');
    }
  };

  const handleAdvanceDialogue = () => {
    onPlaySound('tap');
    if (simStepIdx + 1 < skill.dialogueSteps.length) {
      setSimStepIdx((prev) => prev + 1);
      setSelectedChoice(null);
    } else {
      setSimFinished(true);
      onCompleteSimulator(skill.id, earnedXp, accumulatedBoosts, bestCombo);
    }
  };

  const handleRestartSimulator = () => {
    onPlaySound('tap');
    setSimStepIdx(0);
    setMeters({ empathy: 55, clarity: 55, composure: 55 });
    setCombo(0);
    setBestCombo(0);
    setEarnedXp(0);
    setAccumulatedBoosts({});
    setSelectedChoice(null);
    setSimFinished(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={skill.title}
    >
      <div className="w-full sm:max-w-2xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 max-h-[92vh] flex flex-col overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-1 shrink-0" />

        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-brand-700 dark:text-brand-400 font-semibold">
              {skill.shortTag} · {toFaNum(skill.durationMinutes)} دقیقه
            </p>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 truncate">
              {skill.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن کارگاه"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-3 pb-2 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => {
                onPlaySound('tap');
                setActiveTab('lesson');
              }}
              className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'lesson'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>درس تعاملی</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onPlaySound('tap');
                setActiveTab('simulator');
              }}
              className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'simulator'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>بازی گفتگو</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onPlaySound('tap');
                setActiveTab('practice');
              }}
              className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'practice'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>مأموریت روز</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {activeTab === 'lesson' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {skill.summary}
              </p>

              <div className="space-y-3">
                {skill.concepts.map((concept, idx) => {
                  const viewMode = conceptViewMode[concept.id] ?? 'pro';
                  return (
                    <div
                      key={concept.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/50 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {toFaNum(idx + 1)}. {concept.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {concept.principle}
                      </p>

                      <div className="pt-1 space-y-2">
                        <div className="inline-flex p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-700">
                          <button
                            type="button"
                            onClick={() => handleToggleConceptMode(concept.id, 'pro')}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                              viewMode === 'pro'
                                ? 'bg-white dark:bg-slate-900 text-brand-800 dark:text-brand-300 shadow-sm'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            رفتار حرفه‌ای
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleConceptMode(concept.id, 'mistake')}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                              viewMode === 'mistake'
                                ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-400 shadow-sm'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            اشتباه رایج
                          </button>
                        </div>

                        <div
                          className={`p-3 rounded-xl border text-xs leading-relaxed ${
                            viewMode === 'pro'
                              ? 'bg-brand-50/70 dark:bg-brand-950/40 border-brand-200 dark:border-brand-800 text-slate-900 dark:text-slate-100'
                              : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-100'
                          }`}
                        >
                          {viewMode === 'pro' ? concept.proMove : concept.commonMistake}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                {!isLessonCompleted ? (
                  <button
                    type="button"
                    onClick={() => {
                      onCompleteLesson(skill.id);
                      setActiveTab('simulator');
                    }}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>تکمیل درس (+۲۰ XP) و ورود به شبیه‌ساز</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab('simulator')}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>درس تکمیل شده · رفتن به بازی گفتگو</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'simulator' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#F7F8FA] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {skill.simulatorTitle}
                  </span>
                  <div className="flex items-center gap-3">
                    {combo > 1 && (
                      <span className="font-bold text-amber-600 dark:text-amber-400">
                        کمبو {toFaNum(combo)}×
                      </span>
                    )}
                    <span className="font-bold text-brand-700 dark:text-brand-400">
                      +{toFaNum(earnedXp)} XP
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 tabular-nums">
                  {[
                    { label: 'همدلی', val: meters.empathy, color: 'bg-brand-600' },
                    { label: 'شفافیت', val: meters.clarity, color: 'bg-amber-500' },
                    { label: 'آرامش', val: meters.composure, color: 'bg-slate-600 dark:bg-slate-400' },
                  ].map((m) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                        <span>{m.label}</span>
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {toFaNum(m.val)}٪
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className={`h-full ${m.color} transition-all duration-200`}
                          style={{ width: `${m.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {!simFinished ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{skill.simulatorBrief}</span>
                    <span className="shrink-0 font-semibold text-slate-700 dark:text-slate-300">
                      گام {toFaNum(simStepIdx + 1)} از {toFaNum(skill.dialogueSteps.length)}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 dark:bg-slate-800 text-white space-y-1.5 border border-slate-800 dark:border-slate-700">
                    <p className="text-xs text-brand-300 font-semibold">
                      {currentDialogue.speaker} · {currentDialogue.role}
                    </p>
                    <p className="text-sm sm:text-[15px] leading-relaxed font-medium">
                      «{currentDialogue.prompt}»
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {currentDialogue.choices.map((choice) => {
                      const isPicked = selectedChoice?.id === choice.id;
                      let stateStyle =
                        'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-slate-900 dark:text-slate-100';
                      if (selectedChoice) {
                        if (isPicked) {
                          stateStyle =
                            choice.quality === 'optimal'
                              ? 'border-brand-600 bg-brand-50 dark:bg-brand-950/40 text-slate-900 dark:text-slate-100'
                              : choice.quality === 'moderate'
                              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-slate-900 dark:text-slate-100'
                              : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-slate-900 dark:text-slate-100';
                        } else {
                          stateStyle =
                            'border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={choice.id}
                          type="button"
                          disabled={Boolean(selectedChoice)}
                          onClick={() => handleSelectDialogueChoice(choice)}
                          className={`w-full min-h-[54px] p-3.5 rounded-2xl border text-right text-xs sm:text-sm leading-relaxed font-medium transition-all ${stateStyle}`}
                        >
                          {choice.text}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800/70 space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span
                          className={
                            selectedChoice.quality === 'optimal'
                              ? 'text-brand-700 dark:text-brand-400'
                              : selectedChoice.quality === 'moderate'
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }
                        >
                          {selectedChoice.quality === 'optimal'
                            ? 'انتخاب حرفه‌ای'
                            : selectedChoice.quality === 'moderate'
                            ? 'پاسخ متوسط'
                            : 'واکنش پرریسک'}
                        </span>
                        <span className="text-brand-700 dark:text-brand-400 tabular-nums">
                          +{toFaNum(selectedChoice.xp)} امتیاز XP
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {selectedChoice.feedback}
                      </p>
                      <button
                        type="button"
                        onClick={handleAdvanceDialogue}
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>
                          {simStepIdx + 1 < skill.dialogueSteps.length
                            ? 'ادامه گفتگو'
                            : 'مشاهده نتیجه نهایی شبیه‌ساز'}
                        </span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-5 rounded-2xl border border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-950/30 text-center space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-brand-700 dark:text-brand-400">
                      شبیه‌ساز با موفقیت به پایان رسید
                    </p>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                      مجموع امتیاز کسب‌شده: +{toFaNum(earnedXp)} XP
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      بهترین زنجیره پاسخ درست: {toFaNum(bestCombo)} · مهارت شما در این بعد ارتقا یافت
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('practice')}
                      className="min-h-[46px] px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>رفتن به مأموریت عملی روز</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleRestartSimulator}
                      className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors"
                    >
                      تکرار بازی برای رکورد بالاتر
                    </button>
                  </div>
                </div>
              )}

              {isSimulatorCompleted && !simFinished && (
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  شما قبلاً این شبیه‌ساز را تکمیل کرده‌اید؛ بازی مجدد برای تمرین بیشتر آزاد است.
                </p>
              )}
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F7F8FA] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                  چالش دنیای واقعی
                </p>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {skill.dailyQuestTitle}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {skill.dailyQuestDescription}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="quest-reflection"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  {skill.reflectionPrompt}
                </label>
                <textarea
                  id="quest-reflection"
                  rows={3}
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="تجربه کوتاه خودتان از انجام این تمرین را بنویسید..."
                  className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  onCompleteQuest(
                    skill.id,
                    reflection.trim() || 'مأموریت عملی امروز با آگاهی کامل انجام شد.'
                  );
                }}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {savedQuestReflection
                    ? 'به‌روزرسانی یادداشت مأموریت'
                    : 'تایید انجام مأموریت (+۳۰ XP)'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
