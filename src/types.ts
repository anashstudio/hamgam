export type TraitKey =
  | 'empathy'
  | 'assertiveness'
  | 'composure'
  | 'collaboration'
  | 'adaptability';

export type TraitScores = Record<TraitKey, number>;

export type GameScreen = 'TITLE_MENU' | 'ASSESSMENT' | 'ARCHETYPE_REVEAL' | 'JOURNEY';

export type MainTab = 'today' | 'skills' | 'schedule' | 'report';

export type SchedulePace = 7 | 14 | 21;

export interface AssessmentOption {
  id: string;
  label: string;
  subtext: string;
  deltas: Partial<TraitScores>;
}

export interface AssessmentQuestion {
  id: string;
  contextLabel: string;
  scenario: string;
  options: AssessmentOption[];
}

export interface PersonalityArchetype {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  strengthSummary: string;
  growthFocus: string;
  imagePath: string;
}

export interface LessonConcept {
  id: string;
  title: string;
  principle: string;
  commonMistake: string;
  proMove: string;
}

export interface DialogueChoice {
  id: string;
  text: string;
  quality: 'optimal' | 'moderate' | 'poor';
  feedback: string;
  xp: number;
  meterDeltas: {
    empathy: number;
    clarity: number;
    composure: number;
  };
  traitBoost: Partial<TraitScores>;
}

export interface DialogueStep {
  id: string;
  speaker: string;
  role: string;
  prompt: string;
  choices: DialogueChoice[];
}

export interface SoftSkillModule {
  id: string;
  traitKey: TraitKey;
  title: string;
  shortTag: string;
  durationMinutes: number;
  summary: string;
  whyForPersonality: (score: number) => string;
  concepts: LessonConcept[];
  simulatorTitle: string;
  simulatorBrief: string;
  dialogueSteps: DialogueStep[];
  dailyQuestTitle: string;
  dailyQuestDescription: string;
  reflectionPrompt: string;
}

export interface PrescribedSkill {
  skillId: string;
  priority: 'high' | 'medium' | 'refine';
  priorityLabel: string;
  currentScore: number;
  targetScore: number;
  reason: string;
}

export interface ScheduledDay {
  dayNumber: number;
  dateLabel: string;
  phaseTitle: string;
  title: string;
  type: 'assessment' | 'lesson' | 'simulator' | 'practice' | 'reassessment';
  skillId?: string;
  durationMinutes: number;
  objective: string;
}

export type ThemeMode = 'light' | 'dark';

export type ThemeAccent = 'teal' | 'indigo' | 'emerald' | 'amber' | 'rose';

export type TextScale = 'normal' | 'large';

export interface UserProgress {
  userName: string;
  xp: number;
  streak: number;
  comboBest: number;
  soundMuted: boolean;
  themeMode: ThemeMode;
  accentColor: ThemeAccent;
  textScale: TextScale;
  pace: SchedulePace;
  reminderTime: string;
  startDateIso: string;
  currentDay: number;
  initialScores: TraitScores | null;
  currentScores: TraitScores | null;
  reassessmentScores: TraitScores | null;
  initialArchetypeId: string | null;
  reassessmentArchetypeId: string | null;
  completedLessons: string[];
  completedSimulators: string[];
  completedQuests: Record<string, string>;
  completedDays: number[];
  unlockedBadges: string[];
  assessmentHistory: Array<{
    type: 'initial' | 'reassessment';
    dateIso: string;
    scores: TraitScores;
    archetypeTitle: string;
  }>;
}
