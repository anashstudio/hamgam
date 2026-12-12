import { PrescribedSkill, SchedulePace, ScheduledDay } from '../types';
import { formatPersianDate } from '../utils/persian';
import { SOFT_SKILLS } from './softSkillsData';

export function buildScheduledRoadmap(
  pace: SchedulePace,
  startDateIso: string,
  prescribed: PrescribedSkill[]
): ScheduledDay[] {
  const topSkill1 = prescribed[0]?.skillId ?? 'active-listening';
  const topSkill2 = prescribed[1]?.skillId ?? 'assertive-communication';
  const topSkill3 = prescribed[2]?.skillId ?? 'emotional-regulation';
  const topSkill4 = prescribed[3]?.skillId ?? 'constructive-feedback';
  const topSkill5 = prescribed[4]?.skillId ?? 'adaptive-problem-solving';

  const days: ScheduledDay[] = [];

  // Day 1: Initial Personality Assessment
  days.push({
    dayNumber: 1,
    dateLabel: formatPersianDate(startDateIso, 0),
    phaseTitle: 'فاز ۱ · کشف شخصیت',
    title: 'ارزیابی پایه شخصیت و نقشه مهارت‌ها',
    type: 'assessment',
    durationMinutes: 8,
    objective: 'شناخت الگوی رفتاری فعلی و استخراج مهارت‌های نرم اولویت‌دار',
  });

  if (pace === 7) {
    // 7-day intensive sprint
    const plan: Array<{
      phase: string;
      type: ScheduledDay['type'];
      skillId: string;
      title: string;
      objective: string;
      mins: number;
    }> = [
      {
        phase: 'فاز ۲ · مهارت اولویت اول',
        type: 'lesson',
        skillId: topSkill1,
        title: `درس‌نامه و شبیه‌ساز: ${SOFT_SKILLS[topSkill1].title}`,
        objective: 'یادگیری تکنیک‌های کلیدی و تمرین تعاملی در سناریو',
        mins: 15,
      },
      {
        phase: 'فاز ۲ · تثبیت در عمل',
        type: 'practice',
        skillId: topSkill1,
        title: `مأموریت واقعی: ${SOFT_SKILLS[topSkill1].dailyQuestTitle}`,
        objective: 'اجرای تمرین عملی در تعاملات روزانه و ثبت بازتاب',
        mins: 10,
      },
      {
        phase: 'فاز ۳ · مهارت اولویت دوم',
        type: 'simulator',
        skillId: topSkill2,
        title: `کارگاه تعاملی: ${SOFT_SKILLS[topSkill2].title}`,
        objective: 'شبیه‌سازی گفتگوی حساس و کنترل ترازوی تاثیر',
        mins: 15,
      },
      {
        phase: 'فاز ۳ · تکمیل تعادل',
        type: 'lesson',
        skillId: topSkill3,
        title: `تقویت: ${SOFT_SKILLS[topSkill3].title}`,
        objective: 'مرور مفاهیم کلیدی و سناریوی تصمیم‌گیری',
        mins: 12,
      },
      {
        phase: 'فاز ۴ · یکپارچه‌سازی',
        type: 'practice',
        skillId: topSkill4,
        title: `تمرین ترکیبی: ${SOFT_SKILLS[topSkill4].title}`,
        objective: 'به‌کارگیری مهارت‌های آموخته‌شده در محیط واقعی',
        mins: 12,
      },
    ];

    plan.forEach((item, i) => {
      const dayNumber = i + 2;
      days.push({
        dayNumber,
        dateLabel: formatPersianDate(startDateIso, dayNumber - 1),
        phaseTitle: item.phase,
        title: item.title,
        type: item.type,
        skillId: item.skillId,
        durationMinutes: item.mins,
        objective: item.objective,
      });
    });
  } else if (pace === 14) {
    // 14-day balanced standard journey
    const sequence = [topSkill1, topSkill2, topSkill3, topSkill4];
    let dayCounter = 2;
    sequence.forEach((skillId, idx) => {
      const skill = SOFT_SKILLS[skillId];
      const phaseTitle = `فاز ${idx + 2} · ${skill.shortTag}`;
      days.push({
        dayNumber: dayCounter,
        dateLabel: formatPersianDate(startDateIso, dayCounter - 1),
        phaseTitle,
        title: `آشنایی و مفاهیم: ${skill.title}`,
        type: 'lesson',
        skillId,
        durationMinutes: 10,
        objective: 'تسلط بر تفاوت اشتباه رایج و رفتار حرفه‌ای',
      });
      dayCounter++;

      days.push({
        dayNumber: dayCounter,
        dateLabel: formatPersianDate(startDateIso, dayCounter - 1),
        phaseTitle,
        title: `شبیه‌ساز گفتگو: ${skill.title}`,
        type: 'simulator',
        skillId,
        durationMinutes: 14,
        objective: 'تصمیم‌گیری چندمرحله‌ای در موقعیت واقعی و کسب امتیاز XP',
      });
      dayCounter++;

      days.push({
        dayNumber: dayCounter,
        dateLabel: formatPersianDate(startDateIso, dayCounter - 1),
        phaseTitle,
        title: `مأموریت میدانی: ${skill.shortTag}`,
        type: 'practice',
        skillId,
        durationMinutes: 10,
        objective: skill.dailyQuestTitle,
      });
      dayCounter++;
    });
  } else {
    // 21-day deep mastery journey (all 5 skills x 3.8 days + reassessment)
    const sequence = [topSkill1, topSkill2, topSkill3, topSkill4, topSkill5];
    let dayCounter = 2;
    sequence.forEach((skillId, idx) => {
      const skill = SOFT_SKILLS[skillId];
      const phaseTitle = `فاز ${idx + 2} · ${skill.shortTag}`;
      const steps: Array<{
        type: ScheduledDay['type'];
        title: string;
        objective: string;
        mins: number;
      }> = [
        {
          type: 'lesson',
          title: `مبانی عمیق: ${skill.title}`,
          objective: 'شناخت الگوهای ذهنی و کارت‌های تکنیک',
          mins: 12,
        },
        {
          type: 'simulator',
          title: `شبیه‌ساز چالش: ${skill.title}`,
          objective: 'تمرین انتخاب پاسخ با بازخورد فوری ترازوی تاثیر',
          mins: 15,
        },
        {
          type: 'practice',
          title: `کاربرد روزانه: ${skill.shortTag}`,
          objective: skill.dailyQuestTitle,
          mins: 10,
        },
      ];

      // Add a reinforcement review day on first 4 skills to total 21 days cleanly
      if (idx < 4) {
        steps.push({
          type: 'practice',
          title: `تثبیت و بازبینی: ${skill.shortTag}`,
          objective: 'تکرار آگاهانه و ثبت درس‌آموخته شخصی',
          mins: 8,
        });
      }

      steps.forEach((st) => {
        days.push({
          dayNumber: dayCounter,
          dateLabel: formatPersianDate(startDateIso, dayCounter - 1),
          phaseTitle,
          title: st.title,
          type: st.type,
          skillId,
          durationMinutes: st.mins,
          objective: st.objective,
        });
        dayCounter++;
      });
    });
  }

  // Final Day: Re-assessment & Growth Comparison
  days.push({
    dayNumber: pace,
    dateLabel: formatPersianDate(startDateIso, pace - 1),
    phaseTitle: 'فاز پایانی · سنجش جهش',
    title: 'ارزیابی مجدد شخصیت و کارنامه رشد',
    type: 'reassessment',
    durationMinutes: 8,
    objective: 'مقایسه نمودار قبل و بعد، سنجش میزان رشد و برنامه‌ریزی دور جدید',
  });

  return days;
}
