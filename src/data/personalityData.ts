import {
  AssessmentQuestion,
  PersonalityArchetype,
  PrescribedSkill,
  TraitKey,
  TraitScores,
} from '../types';

export const TRAIT_META: Record<
  TraitKey,
  { label: string; shortLabel: string; description: string }
> = {
  empathy: {
    label: 'همدلی و گوش دادن',
    shortLabel: 'همدلی',
    description: 'توانایی درک احساسات و دیدگاه واقعی دیگران بدون قضاوت شتاب‌زده',
  },
  assertiveness: {
    label: 'قاطعیت محترمانه',
    shortLabel: 'قاطعیت',
    description: 'بیان شفاف خواسته‌ها، مرزگذاری سالم و نه گفتن بدون تنش',
  },
  composure: {
    label: 'خویشتن‌داری هیجانی',
    shortLabel: 'آرامش',
    description: 'حفظ تمرکز، مکث آگاهانه و کنترل واکنش‌ها در فشار و بحران',
  },
  collaboration: {
    label: 'هم‌افزایی و تعامل تیمی',
    shortLabel: 'کار تیمی',
    description: 'مدیریت تعارض، ارائه بازخورد سازنده و ساختن اعتماد جمعی',
  },
  adaptability: {
    label: 'انعطاف‌پذیری و حل مسئله',
    shortLabel: 'انعطاف',
    description: 'تغییر مسیر هوشمندانه هنگام تغییر شرایط و یافتن راه‌حل خلاقانه',
  },
};

export const INITIAL_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    contextLabel: 'موقعیت ۱ · فشار کاری و زمان محدود',
    scenario:
      'یکی از همکاران نزدیک شما در جلسه تیمی با لحنی تند می‌گوید که بخش مربوط به شما باعث تاخیر پروژه شده است، در حالی که شما کارتان را به موقع انجام داده‌اید.',
    options: [
      {
        id: 'q1-a',
        label: 'مکث می‌کنم و با آرامش مستندات زمان‌بندی را نشان می‌دهم و می‌پرسم چطور مشکل را حل کنیم.',
        subtext: 'تمرکز بر واقعیت، خویشتن‌داری و راه‌حل',
        deltas: { composure: 18, assertiveness: 14, collaboration: 10 },
      },
      {
        id: 'q1-b',
        label: 'سعی می‌کنم بفهمم چرا تحت فشار است و بعد از جلسه به صورت خصوصی با او صحبت کنم.',
        subtext: 'درک ریشه تنش و حفظ رابطه',
        deltas: { empathy: 18, composure: 10, collaboration: 12 },
      },
      {
        id: 'q1-c',
        label: 'همان لحظه با قاطعیت پاسخ می‌دهم تا حقم ضایع نشود و دیگر تکرار نکند.',
        subtext: 'دفاع فوری از مرز شخصی',
        deltas: { assertiveness: 18, composure: 4, empathy: 2 },
      },
      {
        id: 'q1-d',
        label: 'سکوت می‌کنم تا جو جلسه متشنج نشود و بعداً به تنهایی روی بخش بعدی کار می‌کنم.',
        subtext: 'پرهیز از درگیری و تمرکز فردی',
        deltas: { adaptability: 10, composure: 8, assertiveness: 2 },
      },
    ],
  },
  {
    id: 'q2',
    contextLabel: 'موقعیت ۲ · درخواست بیش از ظرفیت',
    scenario:
      'آخر وقت پنج‌شنبه است و مدیر یا دوست شما یک کار زمان‌بر و فوری می‌سپارد، در حالی که برنامه‌های شخصی مهمی برای تعطیلات چیده‌اید.',
    options: [
      {
        id: 'q2-a',
        label: 'شفاف ظرفیتم را توضیح می‌دهم و پیشنهاد می‌دهم بخش حیاتی را فردا صبح یا با تقسیم کار انجام دهیم.',
        subtext: 'مرزگذاری حرفه‌ای همراه با جایگزین',
        deltas: { assertiveness: 18, adaptability: 12, collaboration: 8 },
      },
      {
        id: 'q2-b',
        label: 'چون نمی‌خواهم ناراحت شود قبول می‌کنم، حتی اگر مجبور شوم برنامه‌ام را لغو کنم.',
        subtext: 'اولویت دادن به رضایت دیگران',
        deltas: { empathy: 14, collaboration: 10, assertiveness: 2 },
      },
      {
        id: 'q2-c',
        label: 'کلافه می‌شوم اما بدون توضیح زیاد می‌گویم الان نمی‌توانم و بعداً بررسی می‌کنم.',
        subtext: 'رد سریع با فشار ذهنی بالا',
        deltas: { assertiveness: 10, composure: 4, adaptability: 6 },
      },
      {
        id: 'q2-d',
        label: 'با او تماس می‌گیرم تا میزان فوریت واقعی را بسنجم و ببینم کدام قسمت واقعاً باید امروز تمام شود.',
        subtext: 'گفتگوی شفاف و اولویت‌بندی مشترک',
        deltas: { empathy: 12, assertiveness: 14, adaptability: 14 },
      },
    ],
  },
  {
    id: 'q3',
    contextLabel: 'موقعیت ۳ · تغییر ناگهانی برنامه',
    scenario:
      'پس از دو هفته تلاش روی یک طرح، متوجه می‌شوید نیاز کارفرما یا شرایط بازار تغییر کرده و نیمی از کار قبلی دیگر کاربردی ندارد.',
    options: [
      {
        id: 'q3-a',
        label: 'سریع داده‌های جدید را جمع می‌کنم و اجزای قابل استفاده را برای مسیر تازه بازطراحی می‌کنم.',
        subtext: 'پذیرش سریع و چابکی در اجرا',
        deltas: { adaptability: 20, composure: 12, collaboration: 8 },
      },
      {
        id: 'q3-b',
        label: 'ابتدا با تیم هم‌فکری می‌کنم تا روحیه گروه حفظ شود و حس اتلاف انرژی نکنند.',
        subtext: 'همراهی عاطفی و هم‌سوسازی تیم',
        deltas: { empathy: 16, collaboration: 16, adaptability: 8 },
      },
      {
        id: 'q3-c',
        label: 'یک شب استراحت می‌کنم تا خشم و خستگی فروکش کند، بعد با دید تازه سراغ بازنگری می‌روم.',
        subtext: 'مدیریت هیجان پیش از تصمیم‌گیری',
        deltas: { composure: 18, adaptability: 12, empathy: 6 },
      },
      {
        id: 'q3-d',
        label: 'دلایل فنی را مکتوب می‌کنم تا از بخش‌هایی که هنوز ارزش دارند در برابر تغییرات غیرمنطقی دفاع کنم.',
        subtext: 'پافشاری مستدل بر کیفیت کار',
        deltas: { assertiveness: 16, composure: 8, adaptability: 6 },
      },
    ],
  },
  {
    id: 'q4',
    contextLabel: 'موقعیت ۴ · گفتگوی حساس و شنود واقعی',
    scenario:
      'یکی از اعضای خانواده یا همکارانتان درباره اشتباهی که در یک تصمیم مشترک رخ داده با نگرانی با شما درد دل می‌کند.',
    options: [
      {
        id: 'q4-a',
        label: 'حرفش را قطع نمی‌کنم، احساسش را بازتاب می‌دهم و می‌پرسم الان بیشتر نیاز به هم‌فکری دارد یا شنیده شدن.',
        subtext: 'گوش دادن فعال و حضور کامل',
        deltas: { empathy: 20, collaboration: 12, composure: 10 },
      },
      {
        id: 'q4-b',
        label: 'سریع چند راه‌حل عملی پیشنهاد می‌دهم تا زودتر از این حال بد بیرون بیاید.',
        subtext: 'واکنش راه‌حل‌محور و عمل‌گرا',
        deltas: { adaptability: 14, assertiveness: 10, empathy: 6 },
      },
      {
        id: 'q4-c',
        label: 'خونسرد می‌مانم و کمک می‌کنم موضوع را منطقی تحلیل کند تا ابعاد واقعی مسئله مشخص شود.',
        subtext: 'ثبات روانی و تحلیل ساختاریافته',
        deltas: { composure: 16, adaptability: 10, empathy: 8 },
      },
      {
        id: 'q4-d',
        label: 'به او یادآوری می‌کنم هر دو سهم داشته‌ایم و پیشنهاد می‌دهم یک برنامه جبرانی مشترک بچینیم.',
        subtext: 'مسئولیت‌پذیری جمعی و اقدام تیمی',
        deltas: { collaboration: 18, assertiveness: 12, empathy: 10 },
      },
    ],
  },
  {
    id: 'q5',
    contextLabel: 'موقعیت ۵ · ارائه بازخورد دشوار',
    scenario:
      'کیفیت کار یکی از هم‌تیمی‌هایتان اخیراً افت کرده و بقیه اعضا هم از این موضوع گلایه‌مند هستند، اما او متوجه نارضایتی جمع نیست.',
    options: [
      {
        id: 'q5-a',
        label: 'در گفتگویی خصوصی، ابتدا از نقاط قوتش می‌گویم و با مثال‌های مشخص و بدون برچسب‌زدن درباره بهبود گفتگو می‌کنم.',
        subtext: 'بازخورد ساختاریافته و محترمانه',
        deltas: { assertiveness: 16, empathy: 14, collaboration: 14 },
      },
      {
        id: 'q5-b',
        label: 'فقط یک پیام کوتاه و ملایم می‌فرستم تا احساس شرمندگی یا تدافع نکند.',
        subtext: 'ملاحظه بالا با صراحت کمتر',
        deltas: { empathy: 14, composure: 10, assertiveness: 4 },
      },
      {
        id: 'q5-c',
        label: 'یک جلسه بازبینی فرآیند می‌گذارم تا تیم به جای اشاره به فرد، استانداردهای کاری را بازتعریف کند.',
        subtext: 'حل سیستمی و هم‌افزایی تیمی',
        deltas: { collaboration: 18, adaptability: 14, composure: 10 },
      },
      {
        id: 'q5-d',
        label: 'خیلی رک و مستقیم می‌گویم استاندارد فعلی قابل قبول نیست و باید سریع‌تر اصلاح شود.',
        subtext: 'صراحت بالا و تمرکز بر نتیجه',
        deltas: { assertiveness: 18, composure: 6, empathy: 2 },
      },
    ],
  },
  {
    id: 'q6',
    contextLabel: 'موقعیت ۶ · ابهام در مسیر جدید',
    scenario:
      'مسئولیت هدایت یک پروژه یا رویداد تازه به شما سپرده شده که هیچ دستورالعمل مشخصی ندارد و افراد تیم نظرات متضادی دارند.',
    options: [
      {
        id: 'q6-a',
        label: 'از همه می‌خواهم دیدگاهشان را بگویند، نقاط مشترک را استخراج می‌کنم و یک نقشه ساده اولیه می‌سازم.',
        subtext: 'تسهیل‌گری و اجماع‌سازی',
        deltas: { collaboration: 18, empathy: 12, adaptability: 14 },
      },
      {
        id: 'q6-b',
        label: 'یک آزمایش کوچک و سریع تعریف می‌کنم تا با داده‌های واقعی مسیر درست را پیدا کنیم.',
        subtext: 'آزمون‌وخطای هوشمند و انعطاف',
        deltas: { adaptability: 20, assertiveness: 12, composure: 10 },
      },
      {
        id: 'q6-c',
        label: 'با قاطعیت چارچوب و تقسیم وظایف را مشخص می‌کنم تا تیم از سردرگمی خارج شود.',
        subtext: 'رهبری تصمیم‌گیر و شفاف',
        deltas: { assertiveness: 18, composure: 12, collaboration: 8 },
      },
      {
        id: 'q6-d',
        label: 'ابتدا نگرانی‌های پنهان اعضا درباره این ابهام را می‌شنوم تا مقاومت‌های عاطفی کم شود.',
        subtext: 'امنیت روانی و اعتمادسازی',
        deltas: { empathy: 18, composure: 12, collaboration: 12 },
      },
    ],
  },
];

export const REASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'rq1',
    contextLabel: 'ارزیابی مجدد ۱ · تعارض در جمع',
    scenario:
      'پس از تمرین‌های اخیر، در یک جلسه پرفشار فردی ایده شما را بدون دلیل کافی زیر سوال می‌برد. اولین واکنش واقعی شما چیست؟',
    options: [
      {
        id: 'rq1-a',
        label: 'نفس عمیق می‌کشم، با سوال کنجکاوانه از او می‌خواهم دقیق‌ترین دغدغه‌اش را بگوید و محترمانه پاسخ می‌دهم.',
        subtext: 'ترکیب آرامش، کنجکاوی و قاطعیت',
        deltas: { composure: 18, assertiveness: 16, empathy: 14 },
      },
      {
        id: 'rq1-b',
        label: 'از دیگران هم نظر می‌خواهم تا بحث به سمت مقایسه راه‌حل‌ها برود نه تقابل شخصی.',
        subtext: 'هدایت جمع به سمت همکاری',
        deltas: { collaboration: 18, adaptability: 14, composure: 10 },
      },
      {
        id: 'rq1-c',
        label: 'با قاطعیت مرز گفتگوی حرفه‌ای را یادآوری می‌کنم و به اصل موضوع برمی‌گردم.',
        subtext: 'مرزگذاری مستقیم و شفاف',
        deltas: { assertiveness: 20, composure: 12, empathy: 6 },
      },
      {
        id: 'rq1-d',
        label: 'کمی مکث می‌کنم، می‌پذیرم شاید زاویه دیدی دارد که ندیده‌ام و پیشنهاد بازبینی می‌دهم.',
        subtext: 'انعطاف فکری و پذیرش دیدگاه مخالف',
        deltas: { adaptability: 18, empathy: 16, composure: 12 },
      },
    ],
  },
  {
    id: 'rq2',
    contextLabel: 'ارزیابی مجدد ۲ · اولویت‌بندی و نه گفتن',
    scenario:
      'سه کار هم‌زمان به سمت شما می‌آید و ادامه دادن به همه آن‌ها کیفیت کارتان را پایین می‌آورد. امروز چگونه برخورد می‌کنید؟',
    options: [
      {
        id: 'rq2-a',
        label: 'با لحنی محترمانه اما شفاف می‌گویم الان روی اولویت X متمرکز هستم و زمان واقعی انجام کار جدید را اعلام می‌کنم.',
        subtext: 'قاطعیت سالم بدون احساس گناه',
        deltas: { assertiveness: 20, composure: 14, adaptability: 10 },
      },
      {
        id: 'rq2-b',
        label: 'نیازهای هر سه نفر را گوش می‌دهم و با همفکری اولویت واقعی را جابه‌جا می‌کنیم.',
        subtext: 'همدلی همراه با مذاکره تیمی',
        deltas: { empathy: 16, collaboration: 18, assertiveness: 10 },
      },
      {
        id: 'rq2-c',
        label: 'فهرست کارها را بازچینی می‌کنم، بخشی را واگذار می‌کنم و روی کارهای بااثر بالا تمرکز می‌کنم.',
        subtext: 'انعطاف و مدیریت هوشمند منابع',
        deltas: { adaptability: 18, collaboration: 14, composure: 12 },
      },
      {
        id: 'rq2-d',
        label: 'سعی می‌کنم با افزایش ساعت کار همه را راضی نگه دارم تا کسی دلخور نشود.',
        subtext: 'تمایل به پذیرش فشار برای حفظ رضایت',
        deltas: { empathy: 12, collaboration: 8, assertiveness: 2 },
      },
    ],
  },
  {
    id: 'rq3',
    contextLabel: 'ارزیابی مجدد ۳ · بازخورد و رشد تیم',
    scenario:
      'متوجه می‌شوید همکارتان روش نادرستی را برای حل یک مسئله تکرار می‌کند که خروجی کل گروه را کند کرده است.',
    options: [
      {
        id: 'rq3-a',
        label: 'در گفتگویی صمیمی مشاهدات دقیق (نه قضاوت) را مطرح می‌کنم و همراه با او روش جایگزین را تست می‌کنیم.',
        subtext: 'بازخورد مشاهده‌محور و حمایتی',
        deltas: { collaboration: 18, empathy: 16, assertiveness: 14 },
      },
      {
        id: 'rq3-b',
        label: 'ابتدا از او می‌پرسم چه چالشی با روش فعلی دارد تا ریشه مشکل را از زبان خودش بشنوم.',
        subtext: 'شنود فعال پیش از راهنمایی',
        deltas: { empathy: 20, composure: 12, collaboration: 12 },
      },
      {
        id: 'rq3-c',
        label: 'سریع راه‌حل بهینه را معرفی می‌کنم و پیشنهاد آزمایش یک‌روزه روش جدید را می‌دهم.',
        subtext: 'چابکی در بهبود فرآیند',
        deltas: { adaptability: 18, assertiveness: 14, collaboration: 10 },
      },
      {
        id: 'rq3-d',
        label: 'توضیح واضحی درباره استاندارد مورد انتظار می‌دهم و مهلت اصلاح مشخص می‌کنم.',
        subtext: 'شفافیت و مسئولیت‌پذیری بالا',
        deltas: { assertiveness: 18, composure: 14, adaptability: 8 },
      },
    ],
  },
  {
    id: 'rq4',
    contextLabel: 'ارزیابی مجدد ۴ · عبور از شکست یا خطا',
    scenario:
      'یکی از تصمیم‌های خودتان نتیجه مورد انتظار را نداده و تیم منتظر واکنش و جهت‌گیری بعدی شماست.',
    options: [
      {
        id: 'rq4-a',
        label: 'مسئولیت خطا را آرام و شفاف می‌پذیرم، درس کلیدی‌اش را بیان می‌کنم و نقشه اصلاحی تازه می‌چینم.',
        subtext: 'بلوغ هیجانی، شفافیت و انعطاف',
        deltas: { composure: 18, adaptability: 18, assertiveness: 14, collaboration: 12 },
      },
      {
        id: 'rq4-b',
        label: 'از تیم برای فشار ایجادشده عذرخواهی می‌کنم و از تک‌تک اعضا برای اصلاح مسیر کمک می‌گیرم.',
        subtext: 'همدلی و مشارکت واقعی',
        deltas: { empathy: 18, collaboration: 18, composure: 10 },
      },
      {
        id: 'rq4-c',
        label: 'بلافاصله داده‌ها را بررسی می‌کنم تا ببینم چه تغییر سریعی می‌توانیم همین امروز اعمال کنیم.',
        subtext: 'تمرکز عملی بر بازیابی سریع',
        deltas: { adaptability: 20, composure: 12, assertiveness: 12 },
      },
      {
        id: 'rq4-d',
        label: 'سعی می‌کنم آرامش خودم را حفظ کنم و بدون عجله، سناریوهای بعدی را مکتوب کنم.',
        subtext: 'ثبات درونی و تامل آگاهانه',
        deltas: { composure: 20, adaptability: 12, empathy: 8 },
      },
    ],
  },
];

export const ARCHETYPES: Record<string, PersonalityArchetype> = {
  empath_architect: {
    id: 'empath_architect',
    title: 'معمار همدل',
    subtitle: 'قلب تپنده اعتماد و امنیت روانی',
    description:
      'شما به شکل طبیعی حال‌وهوای دیگران را عمیقاً درک می‌کنید و در ساختن پیوندهای انسانی ماندگار توانمند هستید. نقطه جهش شما، ترکیب این همدلی اصیل با مرزگذاری شفاف و قاطعیت آرام است.',
    strengthSummary: 'شنود عمیق، درک هیجانات پنهان و ایجاد آرامش در تعاملات',
    growthFocus: 'تقویت نه گفتن محترمانه و تصمیم‌گیری قاطع در موقعیت‌های پرفشار',
    imagePath: '/src/assets/images/archetype_compass_1797083078176.jpg',
  },
  dynamic_strategist: {
    id: 'dynamic_strategist',
    title: 'استراتژیست پویا',
    subtitle: 'رهبر چابک تصمیم‌های شفاف',
    description:
      'در موقعیت‌های مبهم سریع مسیر را پیدا می‌کنید و در بیان خواسته‌ها صریح و عمل‌گرا هستید. با افزودن لایه گوش دادن فعال و تنظیم هیجان، تاثیرگذاری شما در تیم چندبرابر می‌شود.',
    strengthSummary: 'شفافیت در بیان، جسارت در اقدام و سرعت در انطباق با تغییر',
    growthFocus: 'گوش دادن عمیق‌تر به دغدغه‌های عاطفی و ظرافت در بازخورد',
    imagePath: '/src/assets/images/archetype_astrolabe_1797083078425.jpg',
  },
  calm_navigator: {
    id: 'calm_navigator',
    title: 'ناظر متوازن',
    subtitle: 'لنگر آرامش در میان امواج تغییر',
    description:
      'ثبات هیجانی و دید تحلیلی شما باعث می‌شود در لحظات بحرانی تصمیم‌های عجولانه نگیرید. گام بعدی شما تبدیل این آرامش درونی به کنش‌گری فعال‌تر و رهبری تعاملات جمعی است.',
    strengthSummary: 'خویشتن‌داری بالا، تحلیل منطقی و مدیریت تنش‌های لحظه‌ای',
    growthFocus: 'ابراز فعال‌تر ایده‌ها و تسهیل‌گری در تعارض‌های تیمی',
    imagePath: '/src/assets/images/archetype_astrolabe_1797083078425.jpg',
  },
  collaborative_catalyst: {
    id: 'collaborative_catalyst',
    title: 'هم‌آفرین پویا',
    subtitle: 'پل ارتباطی میان ایده‌ها و آدم‌ها',
    description:
      'شما انرژی جمع را می‌بینید و می‌توانید افراد با دیدگاه‌های متفاوت را حول یک هدف مشترک جمع کنید. با تقویت ثبات در بحران و مرزگذاری دقیق‌تر، اثرگذاری پایدارتری خواهید داشت.',
    strengthSummary: 'هم‌افزایی تیمی، انعطاف فکری و خلق توافق مشترک',
    growthFocus: 'حفظ تمرکز تحت فشار و قاطعیت در لحظات اختلاف نظر',
    imagePath: '/src/assets/images/archetype_compass_1797083078176.jpg',
  },
};

export function calculateTraitScores(
  answers: Array<{ deltas: Partial<TraitScores> }>,
  baseScores?: TraitScores
): TraitScores {
  const scores: TraitScores = baseScores
    ? { ...baseScores }
    : {
        empathy: 36,
        assertiveness: 36,
        composure: 36,
        collaboration: 36,
        adaptability: 36,
      };

  for (const ans of answers) {
    (Object.keys(ans.deltas) as TraitKey[]).forEach((key) => {
      const delta = ans.deltas[key] ?? 0;
      scores[key] = Math.max(25, Math.min(96, scores[key] + (baseScores ? Math.round(delta * 0.45) : delta)));
    });
  }

  return scores;
}

export function determineArchetype(scores: TraitScores): PersonalityArchetype {
  const entries = (Object.entries(scores) as Array<[TraitKey, number]>).sort(
    (a, b) => b[1] - a[1]
  );
  const topTrait = entries[0][0];

  if (topTrait === 'empathy') return ARCHETYPES.empath_architect;
  if (topTrait === 'assertiveness' || topTrait === 'adaptability') {
    return scores.assertiveness >= scores.collaboration
      ? ARCHETYPES.dynamic_strategist
      : ARCHETYPES.collaborative_catalyst;
  }
  if (topTrait === 'composure') return ARCHETYPES.calm_navigator;
  return ARCHETYPES.collaborative_catalyst;
}

const TRAIT_TO_SKILL_ID: Record<TraitKey, string> = {
  empathy: 'active-listening',
  assertiveness: 'assertive-communication',
  composure: 'emotional-regulation',
  collaboration: 'constructive-feedback',
  adaptability: 'adaptive-problem-solving',
};

export function prescribeSoftSkills(scores: TraitScores): PrescribedSkill[] {
  const sortedAsc = (Object.entries(scores) as Array<[TraitKey, number]>).sort(
    (a, b) => a[1] - b[1]
  );

  return sortedAsc.map(([traitKey, score], index) => {
    const skillId = TRAIT_TO_SKILL_ID[traitKey];
    const priority: PrescribedSkill['priority'] =
      index < 2 ? 'high' : index < 4 ? 'medium' : 'refine';
    const priorityLabel =
      priority === 'high'
        ? 'اولویت نخست رشد'
        : priority === 'medium'
        ? 'تقویت تعادل شخصیتی'
        : 'تبدیل به ابرقدرت';

    const targetScore = Math.min(98, score + (priority === 'high' ? 24 : priority === 'medium' ? 16 : 10));

    let reason = '';
    if (priority === 'high') {
      reason = `امتیاز فعلی شما در بعد «${TRAIT_META[traitKey].shortLabel}» نسبت به سایر ابعاد پایین‌تر است و تقویت آن بیشترین جهش را در تعاملات شما ایجاد می‌کند.`;
    } else if (priority === 'medium') {
      reason = `بهبود هدفمند «${TRAIT_META[traitKey].shortLabel}» باعث می‌شود نقاط قوت اصلی شخصیت شما در موقعیت‌های واقعی پایدار بمانند.`;
    } else {
      reason = `این بعد از نقاط قوت برجسته شماست؛ با تمرین تخصصی، آن را به مهارت راهبری تبدیل می‌کنید.`;
    }

    return {
      skillId,
      priority,
      priorityLabel,
      currentScore: score,
      targetScore,
      reason,
    };
  });
}
