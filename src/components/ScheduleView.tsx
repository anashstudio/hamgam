import React, { useState } from 'react';
import { Bell, Calendar, CheckCircle2, Clock, Lock, Play } from 'lucide-react';
import { SchedulePace, ScheduledDay, UserProgress } from '../types';
import { toFaNum } from '../utils/persian';

interface ScheduleViewProps {
  progress: UserProgress;
  roadmap: ScheduledDay[];
  onChangePace: (pace: SchedulePace) => void;
  onChangeReminderTime: (time: string) => void;
  onSelectDay: (dayNumber: number) => void;
  onOpenSkill: (skillId: string, mode?: 'lesson' | 'simulator' | 'practice') => void;
  onStartReassessment: () => void;
}

const REMINDER_TIMES = ['۰۸:۰۰', '۱۳:۰۰', '۱۹:۰۰', '۲۱:۰۰'];

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  progress,
  roadmap,
  onChangePace,
  onChangeReminderTime,
  onSelectDay,
  onOpenSkill,
  onStartReassessment,
}) => {
  const [focusedDayNum, setFocusedDayNum] = useState<number>(progress.currentDay);
  const focusedDay = roadmap.find((d) => d.dayNumber === focusedDayNum) ?? roadmap[0];

  const handleOpenDayAction = (day: ScheduledDay) => {
    if (day.type === 'reassessment') {
      onStartReassessment();
      return;
    }
    if (day.skillId) {
      const mode =
        day.type === 'simulator'
          ? 'simulator'
          : day.type === 'practice'
          ? 'practice'
          : 'lesson';
      onOpenSkill(day.skillId, mode);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              برنامه زمان‌بندی‌شده رشد شما
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              ریتم مطالعه و یادآور روزانه را متناسب با زمان خودتان تنظیم کنید
            </p>
          </div>

          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
            {([7, 14, 21] as SchedulePace[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => onChangePace(p)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors tabular-nums ${
                  progress.pace === p
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {toFaNum(p)} روزه
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Bell className="w-4 h-4 text-brand-700 dark:text-brand-400" />
            <span>ساعت یادآور روزانه:</span>
          </div>
          <div className="flex items-center gap-1.5">
            {REMINDER_TIMES.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => onChangeReminderTime(time)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                  progress.reminderTime === time
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {roadmap.map((day) => {
            const isCurrent = day.dayNumber === progress.currentDay;
            const isSelected = day.dayNumber === focusedDayNum;
            const isDone = progress.completedDays.includes(day.dayNumber);

            return (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setFocusedDayNum(day.dayNumber)}
                className={`min-w-[74px] min-h-[64px] px-3 py-2 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-all tabular-nums ${
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                    : isCurrent
                    ? 'border-brand-400 bg-brand-50 dark:bg-brand-950/50 text-brand-900 dark:text-brand-200'
                    : isDone
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className="text-[11px] opacity-85">روز {toFaNum(day.dayNumber)}</span>
                <span className="text-xs font-bold mt-0.5">{day.dateLabel}</span>
                {isDone && !isSelected && (
                  <span className="text-[10px] text-brand-700 dark:text-brand-400 font-bold mt-0.5">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-brand-700 dark:text-brand-400">
              {focusedDay.phaseTitle}
            </span>
            <span className="flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {toFaNum(focusedDay.durationMinutes)} دقیقه
            </span>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              روز {toFaNum(focusedDay.dayNumber)} · {focusedDay.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {focusedDay.objective}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {focusedDay.type !== 'assessment' && (
              <button
                type="button"
                onClick={() => handleOpenDayAction(focusedDay)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {focusedDay.type === 'reassessment'
                    ? 'شروع ارزیابی مجدد'
                    : 'اجرای تمرین این روز'}
                </span>
              </button>
            )}

            {focusedDay.dayNumber !== progress.currentDay && (
              <button
                type="button"
                onClick={() => onSelectDay(focusedDay.dayNumber)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                تنظیم به عنوان روز فعال امروز
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
          <Calendar className="w-4 h-4 text-brand-700 dark:text-brand-400" />
          <span>نمای کامل تقویم {toFaNum(progress.pace)} روزه</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {roadmap.map((day) => {
            const isDone = progress.completedDays.includes(day.dayNumber);
            const isCurrent = day.dayNumber === progress.currentDay;
            const isFuture = day.dayNumber > progress.currentDay && !isDone;

            return (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setFocusedDayNum(day.dayNumber)}
                className="w-full py-3.5 first:pt-2 last:pb-1 flex items-center justify-between gap-3 text-right hover:bg-slate-50/70 dark:hover:bg-slate-800/50 rounded-xl px-2 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold tabular-nums ${
                      isDone
                        ? 'bg-brand-600 text-white'
                        : isCurrent
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isFuture ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      toFaNum(day.dayNumber)
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      روز {toFaNum(day.dayNumber)} · {day.dateLabel} · {day.phaseTitle}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                      {day.title}
                    </div>
                  </div>
                </div>

                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                  {isDone ? 'تکمیل شد' : isCurrent ? 'امروز' : `${toFaNum(day.durationMinutes)} د`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
