import React from 'react';
import { Award, RefreshCw, TrendingUp } from 'lucide-react';
import { TRAIT_META } from '../data/personalityData';
import { PersonalityArchetype, TraitKey, UserProgress } from '../types';
import { toFaNum } from '../utils/persian';
import { RadarChart } from './RadarChart';

interface ReportViewProps {
  progress: UserProgress;
  currentArchetype: PersonalityArchetype;
  onStartReassessment: () => void;
}

const BADGE_LIST = [
  { id: 'self-explorer', title: 'کاشف خودآگاهی', desc: 'تکمیل ارزیابی پایه شخصیت' },
  { id: 'first-sim', title: 'شبیه‌ساز اول', desc: 'پایان اولین سناریوی تعاملی گفتگو' },
  { id: 'combo-master', title: 'پاسخ‌دهنده دقیق', desc: 'ثبت حداقل ۲ انتخاب حرفه‌ای پیاپی' },
  { id: 'action-taker', title: 'اهل عمل', desc: 'انجام حداقل یک مأموریت دنیای واقعی' },
  { id: 'growth-leap', title: 'جهش شخصیت', desc: 'تکمیل ارزیابی مجدد و مقایسه رشد' },
];

export const ReportView: React.FC<ReportViewProps> = ({
  progress,
  currentArchetype,
  onStartReassessment,
}) => {
  const initialScores = progress.initialScores!;
  const latestScores = progress.reassessmentScores ?? progress.currentScores ?? initialScores;
  const hasReassessed = Boolean(progress.reassessmentScores);
  const trainingDoneCount =
    progress.completedLessons.length +
    progress.completedSimulators.length +
    Object.keys(progress.completedQuests).length;

  const traitKeys: TraitKey[] = [
    'empathy',
    'assertiveness',
    'composure',
    'collaboration',
    'adaptability',
  ];

  const avgInitial = Math.round(
    traitKeys.reduce((acc, k) => acc + initialScores[k], 0) / traitKeys.length
  );
  const avgLatest = Math.round(
    traitKeys.reduce((acc, k) => acc + latestScores[k], 0) / traitKeys.length
  );
  const totalDelta = avgLatest - avgInitial;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <RadarChart
            primaryScores={latestScores}
            comparisonScores={initialScores}
            primaryLabel={hasReassessed ? 'ارزیابی مجدد' : 'پیشرفت فعلی از تمرین‌ها'}
            comparisonLabel="ارزیابی اولیه"
            size={280}
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">
              {hasReassessed ? 'کارنامه مقایسه قبل و بعد' : 'پایش مستمر شخصیت و مهارت‌ها'}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              تیپ فعلی: {currentArchetype.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {hasReassessed
                ? 'نتایج ارزیابی مجدد شما با خط‌چین ارزیابی اولیه مقایسه شده است. می‌توانید برای دور جدید رشد برنامه بچینید.'
                : `تا این لحظه ${toFaNum(trainingDoneCount)} فعالیت آموزشی انجام داده‌اید. پس از تمرین مهارت‌ها، ارزیابی مجدد را انجام دهید تا جهش واقعی ثبت شود.`}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F8FA] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between tabular-nums">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-5 h-5 text-brand-700 dark:text-brand-400" />
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                میانگین کل مهارت‌ها
              </span>
            </div>
            <div className="text-left">
              <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {toFaNum(avgLatest)}٪
              </span>
              {totalDelta !== 0 && (
                <span className="mr-2 text-xs font-bold text-brand-700 dark:text-brand-400">
                  ({totalDelta > 0 ? `+${toFaNum(totalDelta)}` : toFaNum(totalDelta)}٪)
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onStartReassessment}
            className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>
              {hasReassessed
                ? 'تکرار ارزیابی مجدد شخصیت'
                : 'شروع ارزیابی مجدد شخصیت و مقایسه رشد'}
            </span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
          جزئیات رشد در هر بعد شخصیتی
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {traitKeys.map((key) => {
            const initVal = initialScores[key];
            const currVal = latestScores[key];
            const diff = currVal - initVal;

            return (
              <div
                key={key}
                className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {TRAIT_META[key].label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {TRAIT_META[key].description}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 tabular-nums">
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    اولیه {toFaNum(initVal)}٪
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    {toFaNum(currVal)}٪
                  </span>
                  <span
                    className={`min-w-[48px] text-left text-xs font-bold ${
                      diff > 0
                        ? 'text-brand-700 dark:text-brand-400'
                        : diff < 0
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {diff > 0 ? `+${toFaNum(diff)}٪` : diff < 0 ? `${toFaNum(diff)}٪` : '—'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            نشان‌های دستاورد مسیر
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BADGE_LIST.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border transition-colors ${
                  unlocked
                    ? 'border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-[#F7F8FA] dark:bg-slate-800/40 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={
                      unlocked
                        ? 'text-amber-800 dark:text-amber-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {unlocked ? 'باز شده' : 'قفل'}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                  {badge.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {badge.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
