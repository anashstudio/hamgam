import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Gamepad2, Target } from 'lucide-react';
import { SOFT_SKILLS } from '../data/softSkillsData';
import { PrescribedSkill, UserProgress } from '../types';
import { toFaNum } from '../utils/persian';

interface SkillsViewProps {
  prescribedSkills: PrescribedSkill[];
  progress: UserProgress;
  onOpenSkill: (skillId: string, mode?: 'lesson' | 'simulator' | 'practice') => void;
}

export const SkillsView: React.FC<SkillsViewProps> = ({
  prescribedSkills,
  progress,
  onOpenSkill,
}) => {
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          مهارت‌های نرم پیشنهادی شخصیت شما
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          هر مهارت شامل ۳ بخش تعاملی است: درس‌نامه مقایسه‌ای، شبیه‌ساز گفتگوی زنده و مأموریت روزانه.
        </p>
      </div>

      <div className="space-y-4">
        {prescribedSkills.map((item, idx) => {
          const skill = SOFT_SKILLS[item.skillId];
          const lessonDone = progress.completedLessons.includes(skill.id);
          const simDone = progress.completedSimulators.includes(skill.id);
          const questDone = Boolean(progress.completedQuests[skill.id]);
          const completedCount = [lessonDone, simDone, questDone].filter(Boolean).length;
          const currentTraitScore = progress.currentScores?.[skill.traitKey] ?? item.currentScore;

          return (
            <div
              key={skill.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-brand-700 dark:text-brand-400 tabular-nums">
                      {toFaNum(idx + 1)}.
                    </span>
                    <span
                      className={`font-semibold ${
                        item.priority === 'high'
                          ? 'text-amber-700 dark:text-amber-400'
                          : item.priority === 'medium'
                          ? 'text-brand-700 dark:text-brand-400'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.priorityLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{toFaNum(skill.durationMinutes)} دقیقه</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {skill.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {skill.whyForPersonality(currentTraitScore)}
                  </p>
                </div>

                <div className="shrink-0 text-right sm:text-left tabular-nums">
                  <div className="text-xs text-slate-500 dark:text-slate-400">سطح فعلی</div>
                  <div className="text-lg font-extrabold text-brand-700 dark:text-brand-400">
                    {toFaNum(currentTraitScore)}٪
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSkill(skill.id, 'lesson')}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                    lessonDone
                      ? 'border-brand-200 dark:border-brand-800 bg-brand-50/70 dark:bg-brand-950/40 text-brand-800 dark:text-brand-300'
                      : 'border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {lessonDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">درس تعاملی</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSkill(skill.id, 'simulator')}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                    simDone
                      ? 'border-brand-200 dark:border-brand-800 bg-brand-50/70 dark:bg-brand-950/40 text-brand-800 dark:text-brand-300'
                      : 'border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {simDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
                  ) : (
                    <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">شبیه‌ساز</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSkill(skill.id, 'practice')}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                    questDone
                      ? 'border-brand-200 dark:border-brand-800 bg-brand-50/70 dark:bg-brand-950/40 text-brand-800 dark:text-brand-300'
                      : 'border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {questDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
                  ) : (
                    <Target className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">مأموریت</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toFaNum(completedCount)} از ۳ مرحله تکمیل شده
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenSkill(
                      skill.id,
                      !lessonDone ? 'lesson' : !simDone ? 'simulator' : 'practice'
                    )
                  }
                  className="min-h-[40px] px-3 rounded-lg text-xs font-bold text-brand-700 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 flex items-center gap-1 transition-colors"
                >
                  <span>{completedCount === 3 ? 'مرور و تکرار' : 'ادامه تمرین'}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
