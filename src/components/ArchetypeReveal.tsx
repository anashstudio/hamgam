import React, { useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { SOFT_SKILLS } from '../data/softSkillsData';
import { PersonalityArchetype, PrescribedSkill, SchedulePace, TraitScores } from '../types';
import { toFaNum } from '../utils/persian';
import { RadarChart } from './RadarChart';

interface ArchetypeRevealProps {
  userName: string;
  archetype: PersonalityArchetype;
  scores: TraitScores;
  prescribedSkills: PrescribedSkill[];
  pace: SchedulePace;
  onEnterJourney: () => void;
}

export const ArchetypeReveal: React.FC<ArchetypeRevealProps> = ({
  userName,
  archetype,
  scores,
  prescribedSkills,
  pace,
  onEnterJourney,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-6 sm:py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shrink-0 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={archetype.imagePath}
                    alt={archetype.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="18" style={{ stroke: 'var(--brand-600)' }} strokeWidth="2.5" />
                    <path d="M24 10L29 24L24 38L19 24L24 10Z" fill="#D97706" />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">
                  نتیجه ارزیابی شخصیت {userName} · +۵۰ امتیاز XP
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 mt-1">
                  تیپ شخصیتی: {archetype.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {archetype.subtitle}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {archetype.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[#F7F8FA] dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                <p className="text-xs font-bold text-brand-700 dark:text-brand-400">
                  نقطه قوت کلیدی شما
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {archetype.strengthSummary}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F7F8FA] dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                  فرصت اصلی رشد
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {archetype.growthFocus}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-r border-slate-100 dark:border-slate-800 pt-6 lg:pt-0 lg:pr-6">
            <RadarChart primaryScores={scores} size={270} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
                مهارت‌های نرم مورد نیاز شخصیت شما
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                این فهرست بر اساس شکاف‌ها و نقاط قوت تیپ «{archetype.title}» در برنامه {toFaNum(pace)} روزه شما چیده شده است.
              </p>
            </div>
            <div className="text-xs font-semibold text-brand-700 dark:text-brand-400 flex items-center gap-1.5 shrink-0">
              <Calendar className="w-4 h-4" />
              <span>آماده شروع در برنامه زمانی</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {prescribedSkills.slice(0, 4).map((item, idx) => {
              const skill = SOFT_SKILLS[item.skillId];
              return (
                <div
                  key={item.skillId}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-brand-700 dark:text-brand-400 tabular-nums">
                        {toFaNum(idx + 1)}.
                      </span>
                      <span
                        className={`font-semibold ${
                          item.priority === 'high'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {item.priorityLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{skill.durationMinutes} دقیقه تمرین تعاملی</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {skill.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      {item.reason}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <div className="text-right sm:text-left">
                      <div className="text-xs text-slate-500 dark:text-slate-400">فعلی ← هدف</div>
                      <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {toFaNum(item.currentScore)}٪ ←{' '}
                        <span className="text-brand-700 dark:text-brand-400">
                          {toFaNum(item.targetScore)}٪
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onEnterJourney}
              className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>ورود به برنامه زمان‌بندی‌شده و شروع آموزش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
