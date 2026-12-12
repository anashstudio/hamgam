const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaNum(value: number | string): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function formatPersianDate(startIso: string, offsetDays: number): string {
  try {
    const base = new Date(startIso);
    base.setDate(base.getDate() + offsetDays);
    return new Intl.DateTimeFormat('fa-IR', {
      month: 'short',
      day: 'numeric',
    }).format(base);
  } catch {
    return `روز ${toFaNum(offsetDays + 1)}`;
  }
}

export function formatPersianWeekday(startIso: string, offsetDays: number): string {
  try {
    const base = new Date(startIso);
    base.setDate(base.getDate() + offsetDays);
    return new Intl.DateTimeFormat('fa-IR', {
      weekday: 'short',
    }).format(base);
  } catch {
    return '';
  }
}

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

const LEVEL_TITLES = [
  'رهجوی خودآگاهی',
  'کاوشگر ارتباط',
  'هم‌نوای همدل',
  'معمار تعامل',
  'استراتژیست آرام',
  'استاد مهارت‌های نرم',
];

export function getLevelInfo(xp: number): LevelInfo {
  const xpPerLevel = 120;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const currentLevelXp = xp % xpPerLevel;
  const nextLevelXp = xpPerLevel;
  const progressPercent = Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  return {
    level,
    title,
    currentLevelXp,
    nextLevelXp,
    progressPercent,
  };
}
