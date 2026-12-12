import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Palette,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SchedulePace, UserProgress } from '../types';
import { toFaNum } from '../utils/persian';

interface TitleScreenProps {
  existingProgress: UserProgress;
  selectedPace: SchedulePace;
  onSelectPace: (pace: SchedulePace) => void;
  onStartNew: (name: string) => void;
  onContinueExisting: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

const PACE_OPTIONS: Array<{ pace: SchedulePace; label: string; desc: string }> = [
  { pace: 7, label: 'فشرده ۷ روزه', desc: 'تمرکز سریع روی ۲ مهارت حیاتی' },
  { pace: 14, label: 'استاندارد ۱۴ روزه', desc: 'تعادل ایده‌آل آموزش و تمرین واقعی' },
  { pace: 21, label: 'عمیق ۲۱ روزه', desc: 'پوشش کامل هر ۵ مهارت نرم' },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  existingProgress,
  selectedPace,
  onSelectPace,
  onStartNew,
  onContinueExisting,
  soundMuted,
  onToggleSound,
  onOpenSettings,
}) => {
  const [nameInput, setNameInput] = useState(existingProgress.userName || '');
  const [imgError, setImgError] = useState(false);
  const hasSavedJourney = Boolean(existingProgress.initialScores);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        if (hasSavedJourney) {
          onContinueExisting();
        } else {
          onStartNew(nameInput.trim() || 'هم‌سفر');
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [hasSavedJourney, nameInput, onContinueExisting, onStartNew]);

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors">
      {/* Minimal top utility strip */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="36" height="36" rx="10" style={{ fill: 'var(--brand-600)' }} />
            <path
              d="M11 23.5L16.2 15.5L20.5 19.5L25.5 12"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="25.5" cy="12" r="2.3" fill="#FBBF24" />
          </svg>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
            هم‌گام
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="تنظیمات رنگ و تم"
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
          >
            <Palette className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span className="hidden sm:inline">رنگ و تنظیمات</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundMuted ? 'فعال کردن صدای بازی' : 'قطع صدای بازی'}
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-2 text-xs font-medium transition-colors"
          >
            {soundMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            )}
            <span className="hidden sm:inline">{soundMuted ? 'صدا خاموش' : 'صدا فعال'}</span>
          </button>
        </div>
      </header>

      {/* Hero Split */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 lg:py-8 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">
                ارزیابی شخصیت · آموزش تعاملی · سنجش مجدد رشد
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 dark:text-slate-50 leading-tight [text-wrap:balance]">
                شخصیتت را بشناس و مهارت‌های نرمت را با بازی بساز
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                در ۴ گام زمان‌بندی‌شده، الگوی رفتاری خودت را کشف کن، مهارت‌های نرم مورد نیاز شخصیتت را در سناریوهای واقعی تمرین کن و در پایان جهش خودت را دوباره بسنج.
              </p>
            </div>

            {hasSavedJourney ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">مسیر فعال ذخیره شده</p>
                    <p className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      خوش آمدی، {existingProgress.userName}
                    </p>
                  </div>
                  <div className="text-left tabular-nums">
                    <p className="text-sm font-bold text-brand-700 dark:text-brand-400">
                      روز {toFaNum(existingProgress.currentDay)} از {toFaNum(existingProgress.pace)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {toFaNum(existingProgress.xp)} امتیاز XP
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onContinueExisting}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <span>ادامه مسیر زمان‌بندی‌شده</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartNew(nameInput.trim() || existingProgress.userName || 'هم‌سفر')}
                    className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>شروع دوره تازه</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-5">
                <div>
                  <label
                    htmlFor="user-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    نام شما در این مسیر
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="مثلاً: آرش یا سارا"
                    className="w-full min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:bg-white dark:focus:bg-slate-800 transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <CalendarClock className="w-4 h-4 text-brand-700 dark:text-brand-400" />
                      انتخاب ریتم برنامه زمان‌بندی‌شده
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      قابل تغییر در ادامه
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {PACE_OPTIONS.map((opt) => {
                      const active = selectedPace === opt.pace;
                      return (
                        <button
                          key={opt.pace}
                          type="button"
                          onClick={() => onSelectPace(opt.pace)}
                          className={`min-h-[58px] p-3 rounded-xl border text-right transition-all ${
                            active
                              ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 text-slate-900 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                            {opt.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartNew(nameInput.trim() || 'هم‌سفر')}
                  className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>شروع ارزیابی شخصیت و ساخت برنامه</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            )}

            <p className="text-xs text-slate-500 dark:text-slate-400">
              انتخاب با لمس یا کلید Enter · ذخیره خودکار پیشرفت · تمرین روزانه ۱۰ تا ۱۵ دقیقه
            </p>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[260px] lg:min-h-[430px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_journey_map_1797083077198.jpg"
                  alt="نقشه مسیر صعود و رشد مهارت‌های نرم هم‌گام"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-56 sm:h-72 lg:h-full object-cover"
                />
              ) : (
                <div className="w-full flex-1 bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-8">
                  <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                    <circle cx="80" cy="80" r="64" style={{ stroke: 'var(--brand-600)' }} strokeWidth="2" strokeDasharray="6 6" />
                    <path d="M35 115L70 72L95 94L126 48" style={{ stroke: 'var(--brand-600)' }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="126" cy="48" r="8" fill="#D97706" />
                  </svg>
                </div>
              )}

              <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-3 gap-3 text-center tabular-nums">
                <div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    {toFaNum(6)} سناریو
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    شناخت دقیق شخصیت
                  </div>
                </div>
                <div className="border-x border-slate-100 dark:border-slate-800">
                  <div className="text-sm font-extrabold text-brand-700 dark:text-brand-400">
                    {toFaNum(5)} مهارت نرم
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    شبیه‌ساز گفتگوی زنده
                  </div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                    سنجش دوباره
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    نمودار مقایسه رشد
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
