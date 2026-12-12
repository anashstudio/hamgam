import React from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  Sparkles,
} from 'lucide-react';
import { SOFT_SKILLS } from '../data/softSkillsData';
import {
  PersonalityArchetype,
  PrescribedSkill,
  ScheduledDay,
  UserProgress,
} from '../types';
import { getLevelInfo, toFaNum } from '../utils/persian';

interface TodayViewProps {
  progress: UserProgress;
  archetype: PersonalityArchetype;
  todaySchedule: ScheduledDay;
  prescribedSkills: PrescribedSkill[];
  onOpenSkill: (skillId: string, mode?: 'lesson' | 'simulator' | 'practice') => void;
  onCompleteTodayAndAdvance: () => void;
  onStartReassessment: () => void;
  onGoToSchedule: () => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  progress,
  archetype,
  todaySchedule,
  prescribedSkills,
  onOpenSkill,
  onCompleteTodayAndAdvance,
  onStartReassessment,
  onGoToSchedule,
}) => {
  const levelInfo = getLevelInfo(progress.xp);
  const activeSkill = todaySchedule.skillId ? SOFT_SKILLS[todaySchedule.skillId] : null;
  const isTodayDone = progress.completedDays.includes(todaySchedule.dayNumber);

  const handleLaunchToday = () => {
    if (todaySchedule.type === 'reassessment') {
      onStartReassessment();
      return;
    }
    if (activeSkill) {
      const mode =
        todaySchedule.type === 'simulator'
          ? 'simulator'
          : todaySchedule.type === 'practice'
          ? 'practice'
          : 'lesson';
      onOpenSkill(activeSkill.id, mode);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">
              سطح {toFaNum(levelInfo.level)} · {levelInfo.title}
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
              سلام، {progress.userName}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              تیپ شخصیتی:{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-200">
                {archetype.title}
              </span>
            </p>
          </div>

          <div className="text-left shrink-0 space-y-1.5 tabular-nums">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {toFaNum(progress.xp)} امتیاز کل
            </div>
            <div className="w-28 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-brand-600 rounded-full transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {toFaNum(levelInfo.currentLevelXp)} / {toFaNum(levelInfo.nextLevelXp)} تا سطح بعد
            </div>
          </div>
        </div>

        <div className="md:col-span-5 grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>زنجیره تمرین</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
              {toFaNum(progress.streak)}{' '}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">روز</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>پیشرفت برنامه</span>
              <CalendarCheck className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
              {toFaNum(progress.completedDays.length)}/{toFaNum(progress.pace)}{' '}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">روز</span>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-brand-700 dark:text-brand-400 tabular-nums">
              روز {toFaNum(todaySchedule.dayNumber)} از {toFaNum(progress.pace)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{todaySchedule.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{todaySchedule.phaseTitle}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 tabular-nums">
            <Clock className="w-3.5 h-3.5" />
            <span>{toFaNum(todaySchedule.durationMinutes)} دقیقه</span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
            {todaySchedule.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {todaySchedule.objective}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          {todaySchedule.type !== 'assessment' ? (
            <button
              type="button"
              onClick={handleLaunchToday}
              className="flex-1 min-h-[50px] px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {todaySchedule.type === 'reassessment'
                  ? 'شروع ارزیابی مجدد شخصیت'
                  : todaySchedule.type === 'simulator'
                  ? 'ورود به بازی شبیه‌ساز گفتگو'
                  : todaySchedule.type === 'practice'
                  ? 'انجام مأموریت عملی امروز'
                  : 'شروع آموزش تعاملی امروز'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onCompleteTodayAndAdvance}
              className="flex-1 min-h-[50px] px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>ارزیابی انجام شد · ورود به روز دوم برنامه</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          {todaySchedule.dayNumber < progress.pace && todaySchedule.type !== 'assessment' && (
            <button
              type="button"
              onClick={onCompleteTodayAndAdvance}
              className="min-h-[50px] px-5 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 text-brand-700 dark:text-brand-400" />
              <span>{isTodayDone ? 'رفتن به روز بعدی' : 'تکمیل امروز و روز بعد'}</span>
            </button>
          )}
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              مهارت‌های نرم اولویت‌دار شخصیت شما
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              یادآور روزانه تنظیم‌شده برای ساعت {toFaNum(progress.reminderTime)}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToSchedule}
            className="min-h-[40px] px-3 rounded-lg text-xs font-semibold text-brand-700 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-colors whitespace-nowrap"
          >
            مشاهده تقویم کامل
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prescribedSkills.slice(0, 2).map((item) => {
            const skill = SOFT_SKILLS[item.skillId];
            const simDone = progress.completedSimulators.includes(item.skillId);
            const lessonDone = progress.completedLessons.includes(item.skillId);

            return (
              <button
                key={item.skillId}
                type="button"
                onClick={() => onOpenSkill(item.skillId, lessonDone ? 'simulator' : 'lesson')}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/50 hover:border-brand-600/50 hover:bg-white dark:hover:bg-slate-800 text-right transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {item.priorityLabel}
                    </span>
                    <span className="tabular-nums font-bold text-slate-700 dark:text-slate-200">
                      {toFaNum(item.currentScore)}٪
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {skill.title}
                  </h4>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-brand-700 dark:text-brand-400 font-semibold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {simDone ? 'تمرین مجدد' : 'شروع تمرین تعاملی'}
                  </span>
                  <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
