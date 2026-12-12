import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Compass,
  Flame,
  Home,
  Layers,
  Palette,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ArchetypeReveal } from './components/ArchetypeReveal';
import { AssessmentFlow } from './components/AssessmentFlow';
import { ReportView } from './components/ReportView';
import { ScheduleView } from './components/ScheduleView';
import { SettingsModal } from './components/SettingsModal';
import { SkillTrainingModal } from './components/SkillTrainingModal';
import { SkillsView } from './components/SkillsView';
import { TitleScreen } from './components/TitleScreen';
import { TodayView } from './components/TodayView';
import {
  INITIAL_ASSESSMENT_QUESTIONS,
  REASSESSMENT_QUESTIONS,
  calculateTraitScores,
  determineArchetype,
  prescribeSoftSkills,
} from './data/personalityData';
import { buildScheduledRoadmap } from './data/scheduleBuilder';
import { SOFT_SKILLS } from './data/softSkillsData';
import {
  AssessmentOption,
  GameScreen,
  MainTab,
  SchedulePace,
  TraitKey,
  TraitScores,
  UserProgress,
} from './types';
import { getLevelInfo, toFaNum } from './utils/persian';
import { soundFX } from './utils/sound';

const STORAGE_KEY = 'hamgam_softskills_v1';

function createDefaultProgress(
  pace: SchedulePace = 14,
  overrides?: Partial<Pick<UserProgress, 'themeMode' | 'accentColor' | 'textScale' | 'soundMuted'>>
): UserProgress {
  return {
    userName: 'هم‌سفر',
    xp: 0,
    streak: 1,
    comboBest: 0,
    soundMuted: overrides?.soundMuted ?? false,
    themeMode: overrides?.themeMode ?? 'light',
    accentColor: overrides?.accentColor ?? 'teal',
    textScale: overrides?.textScale ?? 'normal',
    pace,
    reminderTime: '۲۰:۰۰',
    startDateIso: new Date().toISOString(),
    currentDay: 1,
    initialScores: null,
    currentScores: null,
    reassessmentScores: null,
    initialArchetypeId: null,
    reassessmentArchetypeId: null,
    completedLessons: [],
    completedSimulators: [],
    completedQuests: {},
    completedDays: [],
    unlockedBadges: [],
    assessmentHistory: [],
  };
}

function loadSavedProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...createDefaultProgress(parsed.pace ?? 14),
      ...parsed,
    };
  } catch {
    return createDefaultProgress();
  }
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadSavedProgress());
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [assessmentMode, setAssessmentMode] = useState<'initial' | 'reassessment'>('initial');
  const [activeTab, setActiveTab] = useState<MainTab>('today');
  const [selectedPaceOnTitle, setSelectedPaceOnTitle] = useState<SchedulePace>(progress.pace);
  const [modalSkill, setModalSkill] = useState<{
    skillId: string;
    mode: 'lesson' | 'simulator' | 'practice';
  } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', progress.themeMode === 'dark');
    root.setAttribute('data-accent', progress.accentColor);
    root.setAttribute('data-text-scale', progress.textScale);
  }, [progress.themeMode, progress.accentColor, progress.textScale]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const activeScores = progress.reassessmentScores ?? progress.currentScores ?? progress.initialScores;

  const activeArchetype = useMemo(() => {
    if (!activeScores) {
      return determineArchetype({
        empathy: 60,
        assertiveness: 60,
        composure: 60,
        collaboration: 60,
        adaptability: 60,
      });
    }
    return determineArchetype(activeScores);
  }, [activeScores]);

  const prescribedSkills = useMemo(() => {
    const base = progress.initialScores ?? {
      empathy: 50,
      assertiveness: 50,
      composure: 50,
      collaboration: 50,
      adaptability: 50,
    };
    return prescribeSoftSkills(base);
  }, [progress.initialScores]);

  const roadmap = useMemo(
    () => buildScheduledRoadmap(progress.pace, progress.startDateIso, prescribedSkills),
    [progress.pace, progress.startDateIso, prescribedSkills]
  );

  const todaySchedule = useMemo(
    () => roadmap.find((d) => d.dayNumber === progress.currentDay) ?? roadmap[0],
    [roadmap, progress.currentDay]
  );

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextMuted = !prev.soundMuted;
      if (!nextMuted) soundFX.tap(false);
      return { ...prev, soundMuted: nextMuted };
    });
  };

  const handleStartNew = (name: string) => {
    soundFX.step(progress.soundMuted);
    const fresh = createDefaultProgress(selectedPaceOnTitle, {
      themeMode: progress.themeMode,
      accentColor: progress.accentColor,
      textScale: progress.textScale,
      soundMuted: progress.soundMuted,
    });
    fresh.userName = name;
    setProgress(fresh);
    setAssessmentMode('initial');
    setScreen('ASSESSMENT');
  };

  const handleContinueExisting = () => {
    soundFX.tap(progress.soundMuted);
    setScreen('JOURNEY');
  };

  const handleCompleteAssessment = (selectedOptions: AssessmentOption[]) => {
    if (assessmentMode === 'initial') {
      const computed = calculateTraitScores(selectedOptions);
      const archetype = determineArchetype(computed);
      soundFX.levelUp(progress.soundMuted);

      setProgress((prev) => ({
        ...prev,
        xp: prev.xp + 50,
        initialScores: computed,
        currentScores: { ...computed },
        initialArchetypeId: archetype.id,
        completedDays: [1],
        currentDay: Math.min(prev.pace, 2),
        unlockedBadges: Array.from(new Set([...prev.unlockedBadges, 'self-explorer'])),
        assessmentHistory: [
          ...prev.assessmentHistory,
          {
            type: 'initial',
            dateIso: new Date().toISOString(),
            scores: computed,
            archetypeTitle: archetype.title,
          },
        ],
      }));
      setScreen('ARCHETYPE_REVEAL');
    } else {
      const base = progress.currentScores ?? progress.initialScores ?? undefined;
      const reassessed = calculateTraitScores(selectedOptions, base);
      const newArchetype = determineArchetype(reassessed);
      soundFX.levelUp(progress.soundMuted);

      setProgress((prev) => ({
        ...prev,
        xp: prev.xp + 80,
        reassessmentScores: reassessed,
        currentScores: reassessed,
        reassessmentArchetypeId: newArchetype.id,
        completedDays: Array.from(new Set([...prev.completedDays, prev.pace])),
        unlockedBadges: Array.from(new Set([...prev.unlockedBadges, 'growth-leap'])),
        assessmentHistory: [
          ...prev.assessmentHistory,
          {
            type: 'reassessment',
            dateIso: new Date().toISOString(),
            scores: reassessed,
            archetypeTitle: newArchetype.title,
          },
        ],
      }));
      setScreen('JOURNEY');
      setActiveTab('report');
      showToast('ارزیابی مجدد ثبت شد! +۸۰ XP · مقایسه نمودار قبل و بعد آماده است.');
    }
  };

  const handleCompleteLesson = (skillId: string) => {
    soundFX.success(progress.soundMuted);
    setProgress((prev) => {
      const alreadyDone = prev.completedLessons.includes(skillId);
      const nextLessons = alreadyDone ? prev.completedLessons : [...prev.completedLessons, skillId];
      const traitKey = SOFT_SKILLS[skillId]?.traitKey;
      const nextScores = prev.currentScores ? { ...prev.currentScores } : null;
      if (!alreadyDone && nextScores && traitKey) {
        nextScores[traitKey] = Math.min(98, nextScores[traitKey] + 3);
      }
      return {
        ...prev,
        xp: prev.xp + (alreadyDone ? 0 : 20),
        completedLessons: nextLessons,
        currentScores: nextScores,
      };
    });
    showToast('درس تعاملی تکمیل شد! +۲۰ XP');
  };

  const handleCompleteSimulator = (
    skillId: string,
    earnedXp: number,
    traitBoosts: Partial<TraitScores>,
    bestCombo: number
  ) => {
    soundFX.levelUp(progress.soundMuted);
    setProgress((prev) => {
      const nextScores: TraitScores | null = prev.currentScores ? { ...prev.currentScores } : null;
      if (nextScores) {
        (Object.keys(traitBoosts) as TraitKey[]).forEach((k) => {
          const add = Math.round((traitBoosts[k] ?? 0) * 0.5);
          nextScores[k] = Math.min(98, nextScores[k] + add);
        });
      }

      const badges = new Set(prev.unlockedBadges);
      badges.add('first-sim');
      if (bestCombo >= 2) badges.add('combo-master');

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        comboBest: Math.max(prev.comboBest, bestCombo),
        completedSimulators: Array.from(new Set([...prev.completedSimulators, skillId])),
        currentScores: nextScores,
        unlockedBadges: Array.from(badges),
      };
    });
  };

  const handleCompleteQuest = (skillId: string, reflection: string) => {
    soundFX.success(progress.soundMuted);
    setProgress((prev) => {
      const isNew = !prev.completedQuests[skillId];
      const traitKey = SOFT_SKILLS[skillId]?.traitKey;
      const nextScores = prev.currentScores ? { ...prev.currentScores } : null;
      if (isNew && nextScores && traitKey) {
        nextScores[traitKey] = Math.min(98, nextScores[traitKey] + 4);
      }

      const nextDays = prev.completedDays.includes(prev.currentDay)
        ? prev.completedDays
        : [...prev.completedDays, prev.currentDay];

      return {
        ...prev,
        xp: prev.xp + (isNew ? 30 : 5),
        streak: isNew ? prev.streak + 1 : prev.streak,
        completedQuests: { ...prev.completedQuests, [skillId]: reflection },
        completedDays: nextDays,
        currentScores: nextScores,
        unlockedBadges: Array.from(new Set([...prev.unlockedBadges, 'action-taker'])),
      };
    });
    setModalSkill(null);
    showToast('مأموریت روزانه با موفقیت ثبت شد! +۳۰ XP');
  };

  const handleCompleteTodayAndAdvance = () => {
    soundFX.success(progress.soundMuted);
    setProgress((prev) => {
      const nextDays = prev.completedDays.includes(prev.currentDay)
        ? prev.completedDays
        : [...prev.completedDays, prev.currentDay];
      const nextDay = Math.min(prev.pace, prev.currentDay + 1);
      return {
        ...prev,
        completedDays: nextDays,
        currentDay: nextDay,
        streak: prev.streak + (nextDay > prev.currentDay ? 1 : 0),
      };
    });
    showToast('به روز بعدی برنامه زمان‌بندی‌شده منتقل شدید.');
  };

  const handleChangePace = (pace: SchedulePace) => {
    soundFX.tap(progress.soundMuted);
    setProgress((prev) => ({
      ...prev,
      pace,
      currentDay: Math.min(prev.currentDay, pace),
    }));
    showToast(`برنامه زمانی روی ریتم ${toFaNum(pace)} روزه تنظیم شد.`);
  };

  const handleStartReassessment = () => {
    soundFX.step(progress.soundMuted);
    setAssessmentMode('reassessment');
    setScreen('ASSESSMENT');
  };

  const renderSettingsModal = () =>
    settingsOpen && (
      <SettingsModal
        progress={progress}
        onClose={() => {
          soundFX.tap(progress.soundMuted);
          setSettingsOpen(false);
        }}
        onUpdateName={(name) => {
          setProgress((prev) => ({ ...prev, userName: name }));
          showToast('نام شما به‌روزرسانی شد.');
        }}
        onChangeThemeMode={(themeMode) => {
          soundFX.tap(progress.soundMuted);
          setProgress((prev) => ({ ...prev, themeMode }));
        }}
        onChangeAccent={(accentColor) => {
          soundFX.tap(progress.soundMuted);
          setProgress((prev) => ({ ...prev, accentColor }));
        }}
        onChangeTextScale={(textScale) => {
          soundFX.tap(progress.soundMuted);
          setProgress((prev) => ({ ...prev, textScale }));
        }}
        onToggleSound={handleToggleSound}
        onChangePace={handleChangePace}
        onChangeReminderTime={(time) => {
          soundFX.tap(progress.soundMuted);
          setProgress((prev) => ({ ...prev, reminderTime: time }));
          showToast(`یادآور روزانه روی ساعت ${time} تنظیم شد.`);
        }}
        onResetAll={() => {
          soundFX.warning(progress.soundMuted);
          const fresh = createDefaultProgress(progress.pace, {
            themeMode: progress.themeMode,
            accentColor: progress.accentColor,
            textScale: progress.textScale,
            soundMuted: progress.soundMuted,
          });
          setProgress(fresh);
          setSettingsOpen(false);
          setScreen('TITLE_MENU');
          showToast('پیشرفت با موفقیت پاک شد.');
        }}
      />
    );

  if (screen === 'TITLE_MENU') {
    return (
      <>
        <TitleScreen
          existingProgress={progress}
          selectedPace={selectedPaceOnTitle}
          onSelectPace={(p) => {
            soundFX.tap(progress.soundMuted);
            setSelectedPaceOnTitle(p);
          }}
          onStartNew={handleStartNew}
          onContinueExisting={handleContinueExisting}
          soundMuted={progress.soundMuted}
          onToggleSound={handleToggleSound}
          onOpenSettings={() => {
            soundFX.tap(progress.soundMuted);
            setSettingsOpen(true);
          }}
        />
        {renderSettingsModal()}
      </>
    );
  }

  if (screen === 'ASSESSMENT') {
    return (
      <>
        <AssessmentFlow
          mode={assessmentMode}
          questions={
            assessmentMode === 'initial'
              ? INITIAL_ASSESSMENT_QUESTIONS
              : REASSESSMENT_QUESTIONS
          }
          onComplete={handleCompleteAssessment}
          onCancel={() => {
            soundFX.tap(progress.soundMuted);
            setScreen(progress.initialScores ? 'JOURNEY' : 'TITLE_MENU');
          }}
          onPlayStepSound={() => soundFX.step(progress.soundMuted)}
        />
        {renderSettingsModal()}
      </>
    );
  }

  if (screen === 'ARCHETYPE_REVEAL' && progress.initialScores) {
    return (
      <>
        <ArchetypeReveal
          userName={progress.userName}
          archetype={determineArchetype(progress.initialScores)}
          scores={progress.initialScores}
          prescribedSkills={prescribedSkills}
          pace={progress.pace}
          onEnterJourney={() => {
            soundFX.tap(progress.soundMuted);
            setScreen('JOURNEY');
            setActiveTab('today');
          }}
        />
        {renderSettingsModal()}
      </>
    );
  }

  const levelInfo = getLevelInfo(progress.xp);
  const navItems: Array<{ id: MainTab; label: string; icon: React.ReactNode }> = [
    { id: 'today', label: 'مسیر امروز', icon: <Home className="w-5 h-5" /> },
    { id: 'skills', label: 'مهارت‌ها', icon: <Layers className="w-5 h-5" /> },
    { id: 'schedule', label: 'برنامه زمانی', icon: <CalendarDays className="w-5 h-5" /> },
    { id: 'report', label: 'کارنامه رشد', icon: <BarChart3 className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 lg:pb-8 transition-colors">
      <header className="sticky top-0 z-30 h-[54px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="10" style={{ fill: 'var(--brand-600)' }} />
              <path
                d="M11 23.5L16.2 15.5L20.5 19.5L25.5 12"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="25.5" cy="12" r="2.4" fill="#FBBF24" />
            </svg>
            <span className="text-base font-extrabold text-slate-900 dark:text-slate-100 whitespace-nowrap">
              هم‌گام
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 tabular-nums">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Compass className="w-4 h-4 text-brand-700 dark:text-brand-400" />
              <span>{activeArchetype.title}</span>
              <span aria-hidden="true">·</span>
            </div>

            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
              <Flame className="w-4 h-4" />
              <span>{toFaNum(progress.streak)}</span>
            </div>

            <span className="text-xs font-extrabold text-brand-700 dark:text-brand-400">
              {toFaNum(progress.xp)} XP
            </span>

            <button
              type="button"
              onClick={() => {
                soundFX.tap(progress.soundMuted);
                setSettingsOpen(true);
              }}
              aria-label="تنظیمات رنگ و ظاهر"
              className="min-h-[40px] min-w-[40px] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              <Palette className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            </button>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={progress.soundMuted ? 'روشن کردن صدا' : 'قطع صدا'}
              className="min-h-[40px] min-w-[40px] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              {progress.soundMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4 text-brand-700 dark:text-brand-400" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 lg:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:flex lg:col-span-3 flex-col gap-4 sticky top-[76px]">
          <nav
            aria-label="منوی اصلی"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-3 space-y-1"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundFX.tap(progress.soundMuted);
                    setActiveTab(item.id);
                  }}
                  className={`w-full min-h-[48px] px-4 rounded-2xl text-sm font-bold flex items-center gap-3 transition-colors ${
                    active
                      ? 'bg-brand-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">سطح فعلی</span>
              <span className="font-bold text-brand-700 dark:text-brand-400 tabular-nums">
                سطح {toFaNum(levelInfo.level)}
              </span>
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {levelInfo.title}
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.tap(progress.soundMuted);
                setSettingsOpen(true);
              }}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Palette className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span>تنظیمات رنگ و تم</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.tap(progress.soundMuted);
                setScreen('TITLE_MENU');
              }}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F7F8FA] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازگشت به صفحه آغازین</span>
            </button>
          </div>
        </aside>

        <main className="lg:col-span-9 min-w-0">
          {activeTab === 'today' && (
            <TodayView
              progress={progress}
              archetype={activeArchetype}
              todaySchedule={todaySchedule}
              prescribedSkills={prescribedSkills}
              onOpenSkill={(skillId, mode = 'lesson') => {
                soundFX.tap(progress.soundMuted);
                setModalSkill({ skillId, mode });
              }}
              onCompleteTodayAndAdvance={handleCompleteTodayAndAdvance}
              onStartReassessment={handleStartReassessment}
              onGoToSchedule={() => {
                soundFX.tap(progress.soundMuted);
                setActiveTab('schedule');
              }}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsView
              prescribedSkills={prescribedSkills}
              progress={progress}
              onOpenSkill={(skillId, mode = 'lesson') => {
                soundFX.tap(progress.soundMuted);
                setModalSkill({ skillId, mode });
              }}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              progress={progress}
              roadmap={roadmap}
              onChangePace={handleChangePace}
              onChangeReminderTime={(time) => {
                soundFX.tap(progress.soundMuted);
                setProgress((prev) => ({ ...prev, reminderTime: time }));
                showToast(`یادآور روزانه روی ساعت ${time} تنظیم شد.`);
              }}
              onSelectDay={(dayNum) => {
                soundFX.tap(progress.soundMuted);
                setProgress((prev) => ({ ...prev, currentDay: dayNum }));
                setActiveTab('today');
                showToast(`روز ${toFaNum(dayNum)} به عنوان روز فعال انتخاب شد.`);
              }}
              onOpenSkill={(skillId, mode = 'lesson') => {
                soundFX.tap(progress.soundMuted);
                setModalSkill({ skillId, mode });
              }}
              onStartReassessment={handleStartReassessment}
            />
          )}

          {activeTab === 'report' && progress.initialScores && (
            <ReportView
              progress={progress}
              currentArchetype={activeArchetype}
              onStartReassessment={handleStartReassessment}
            />
          )}
        </main>
      </div>

      <nav
        aria-label="ناوبری پایین موبایل"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 items-center"
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundFX.tap(progress.soundMuted);
                setActiveTab(item.id);
              }}
              className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? 'text-brand-700 dark:text-brand-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              {item.icon}
              <span className="text-[11px] leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {modalSkill && SOFT_SKILLS[modalSkill.skillId] && (
        <SkillTrainingModal
          skill={SOFT_SKILLS[modalSkill.skillId]}
          initialMode={modalSkill.mode}
          isLessonCompleted={progress.completedLessons.includes(modalSkill.skillId)}
          isSimulatorCompleted={progress.completedSimulators.includes(modalSkill.skillId)}
          savedQuestReflection={progress.completedQuests[modalSkill.skillId]}
          onClose={() => {
            soundFX.tap(progress.soundMuted);
            setModalSkill(null);
          }}
          onCompleteLesson={handleCompleteLesson}
          onCompleteSimulator={handleCompleteSimulator}
          onCompleteQuest={handleCompleteQuest}
          onPlaySound={(type) => soundFX[type](progress.soundMuted)}
        />
      )}

      {renderSettingsModal()}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold shadow-lg whitespace-nowrap max-w-[92vw] truncate"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
