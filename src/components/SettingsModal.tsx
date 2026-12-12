import React, { useState } from 'react';
import {
  Bell,
  CalendarClock,
  Check,
  Moon,
  Palette,
  RotateCcw,
  Sun,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { SchedulePace, TextScale, ThemeAccent, ThemeMode, UserProgress } from '../types';
import { toFaNum } from '../utils/persian';

interface SettingsModalProps {
  progress: UserProgress;
  onClose: () => void;
  onUpdateName: (name: string) => void;
  onChangeThemeMode: (mode: ThemeMode) => void;
  onChangeAccent: (accent: ThemeAccent) => void;
  onChangeTextScale: (scale: TextScale) => void;
  onToggleSound: () => void;
  onChangePace: (pace: SchedulePace) => void;
  onChangeReminderTime: (time: string) => void;
  onResetAll: () => void;
}

const ACCENT_PALETTES: Array<{
  id: ThemeAccent;
  label: string;
  swatch: string;
}> = [
  { id: 'teal', label: 'فیروزه‌ای', swatch: '#0D9488' },
  { id: 'indigo', label: 'لاجوردی', swatch: '#4F46E5' },
  { id: 'emerald', label: 'زمردی', swatch: '#059669' },
  { id: 'amber', label: 'کهربایی', swatch: '#D97706' },
  { id: 'rose', label: 'یاقوتی', swatch: '#E11D48' },
];

const REMINDER_TIMES = ['۰۸:۰۰', '۱۳:۰۰', '۱۹:۰۰', '۲۱:۰۰'];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  progress,
  onClose,
  onUpdateName,
  onChangeThemeMode,
  onChangeAccent,
  onChangeTextScale,
  onToggleSound,
  onChangePace,
  onChangeReminderTime,
  onResetAll,
}) => {
  const [nameDraft, setNameDraft] = useState(progress.userName);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleNameBlur = () => {
    const trimmed = nameDraft.trim();
    if (trimmed && trimmed !== progress.userName) {
      onUpdateName(trimmed);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تنظیمات ظاهر و برنامه"
    >
      <div className="w-full sm:max-w-lg bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-1 shrink-0" />

        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              تنظیمات ظاهر و شخصی‌سازی
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن تنظیمات"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Appearance Mode: Light / Dark */}
          <div className="space-y-2.5">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              حالت نمایش صفحه
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeThemeMode('light')}
                className={`min-h-[48px] px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-bold transition-all ${
                  progress.themeMode === 'light'
                    ? 'border-brand-600 bg-brand-50 dark:bg-brand-950/50 text-brand-800 dark:text-brand-300'
                    : 'border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>حالت روشن</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeThemeMode('dark')}
                className={`min-h-[48px] px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-bold transition-all ${
                  progress.themeMode === 'dark'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/60 text-brand-800 dark:text-brand-300'
                    : 'border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>حالت تاریک</span>
              </button>
            </div>
          </div>

          {/* Accent Color Picker */}
          <div className="space-y-2.5">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              پالت رنگ اصلی اپلیکیشن
            </span>
            <div className="grid grid-cols-5 gap-2">
              {ACCENT_PALETTES.map((palette) => {
                const selected = progress.accentColor === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => onChangeAccent(palette.id)}
                    className={`min-h-[64px] p-2 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                      selected
                        ? 'border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-800'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: palette.swatch }}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      {palette.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Scale & Sound */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/50 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <Type className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                <span>اندازه نوشته‌ها</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onChangeTextScale('normal')}
                  className={`min-h-[38px] rounded-xl text-xs font-bold transition-colors ${
                    progress.textScale === 'normal'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  استاندارد
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTextScale('large')}
                  className={`min-h-[38px] rounded-xl text-xs font-bold transition-colors ${
                    progress.textScale === 'large'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  بزرگ‌تر
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/50 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                {progress.soundMuted ? (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                ) : (
                  <Volume2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                )}
                <span>افکت صوتی بازی</span>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                className={`w-full min-h-[38px] rounded-xl text-xs font-bold transition-colors ${
                  !progress.soundMuted
                    ? 'bg-brand-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {progress.soundMuted ? 'خاموش (برای روشن‌کردن لمس کنید)' : 'روشن و فعال'}
              </button>
            </div>
          </div>

          {/* User Name & Schedule Preferences */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label
                htmlFor="settings-username"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                نام نمایشی شما
              </label>
              <input
                id="settings-username"
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={handleNameBlur}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                ریتم برنامه زمانی:
              </span>
              <div className="flex items-center gap-1.5">
                {([7, 14, 21] as SchedulePace[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => onChangePace(p)}
                    className={`min-h-[36px] px-3 rounded-xl text-xs font-bold tabular-nums transition-colors ${
                      progress.pace === p
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {toFaNum(p)} روزه
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                ساعت یادآور روزانه:
              </span>
              <div className="flex items-center gap-1.5">
                {REMINDER_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => onChangeReminderTime(time)}
                    className={`min-h-[36px] px-2.5 rounded-xl text-xs font-bold tabular-nums transition-colors ${
                      progress.reminderTime === time
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Safe Reset Option */}
          {progress.initialScores && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>پاک‌کردن پیشرفت و شروع ارزیابی جدید</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 space-y-2.5">
                  <p className="text-xs font-bold text-rose-900 dark:text-rose-200">
                    مطمئن هستید؟ تمام امتیازات و تمرین‌های ثبت‌شده پاک می‌شوند.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetAll();
                      }}
                      className="flex-1 min-h-[40px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                    >
                      بله، شروع از نو
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 min-h-[40px] rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      انصراف
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
