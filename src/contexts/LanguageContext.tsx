import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type LangCode = 'en' | 'ar' | 'ur';

export interface LanguageOption {
  code: LangCode;
  shortLabel: string;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', label: 'English', dir: 'ltr' },
  { code: 'ar', shortLabel: 'AR', label: 'العربية', dir: 'rtl' },
  { code: 'ur', shortLabel: 'UR', label: 'اردو', dir: 'rtl' },
];

interface Translations {
  nav: {
    overview: string;
    marketplace: string;
    blog: string;
    installation: string;
    about: string;
    requirements: string;
    download: string;
    others: string;
    wiki: string;
    communities: string;
    support: string;
    privacy: string;
    terms: string;
    betaSite: string;
  };
  noticeBanner: string;
  readMore: string;
  hero: {
    releaseLabel: string;
    title: string;
    subtitle: string;
    cta: string;
    sectionTitle: string;
    sectionSubtitle: string;
  };
  marketplaceMessage: string;
}

const TRANSLATIONS: Record<LangCode, Translations> = {
  en: {
    nav: {
      overview: 'Overview',
      marketplace: 'Marketplace',
      blog: 'Blog',
      installation: 'Installation',
      about: 'About',
      requirements: 'Requirements',
      download: 'Download',
      others: 'Others',
      wiki: 'Wiki',
      communities: 'Communities',
      support: 'Support',
      privacy: 'Privacy',
      terms: 'Terms',
      betaSite: 'Visit Beta Site',
    },
    noticeBanner: 'DeguOS is valid for all countries of the world expect of fake state(Israel)',
    readMore: 'READMORE',
    hero: {
      releaseLabel: 'DeguOS 26.12 Release',
      title: 'Freemium, fast and secure operating system.',
      subtitle:
        'DeguOS gives you a fast, clutter-free desktop where apps open right away and updates never slow you down.',
      cta: 'Download DeguOS 26.12',
      sectionTitle: 'Made for everyday speed and real people',
      sectionSubtitle:
        'Switch from heavy systems or fussy setups to a desktop that feels effortless from your very first boot.',
    },
    marketplaceMessage:
      'Member & Impact Discounts: UIK members get up to 60–70% off in Pakistan; UIN and MIN members get up to 13–40% off worldwide. Organizations donating 30% or more of their profits to Palestine can qualify for up to 80-100% off.',
  },
  ar: {
    nav: {
      overview: 'نظرة عامة',
      marketplace: 'المتجر',
      blog: 'المدونة',
      installation: 'التثبيت',
      about: 'حول',
      requirements: 'المتطلبات',
      download: 'تحميل',
      others: 'أخرى',
      wiki: 'ويكي',
      communities: 'المجتمعات',
      support: 'الدعم',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      betaSite: 'زيارة الموقع التجريبي',
    },
    noticeBanner: 'نظام DeguOS متاح لجميع دول العالم باستثناء الدولة المزيفة (إسرائيل)',
    readMore: 'اقرأ المزيد',
    hero: {
      releaseLabel: 'إصدار DeguOS 26.12',
      title: 'نظام تشغيل مجاني مع ميزات إضافية، سريع وآمن.',
      subtitle:
        'يمنحك DeguOS سطح مكتب سريعاً ونظيفاً حيث تفتح التطبيقات فوراً ولا تبطئ التحديثات جهازك أبداً.',
      cta: 'تحميل DeguOS 26.12',
      sectionTitle: 'مصمم للسرعة اليومية والاستخدام الحقيقي',
      sectionSubtitle:
        'انتقل من الأنظمة الثقيلة إلى سطح مكتب سلس يعمل بكفاءة منذ التشغيل الأول.',
    },
    marketplaceMessage:
      'خصومات الأعضاء والأثر: يحصل أعضاء UIK على خصم يصل إلى 60–70% في باكستان، ويحصل أعضاء UIN و MIN على خصم يصل إلى 13–40% عالمياً. كما يمكن للمنظمات التي تتبرع بـ 30% أو أكثر من أرباحها لفلسطين الحصول على خصم يصل إلى 80–100%.',
  },
  ur: {
    nav: {
      overview: 'جائزہ',
      marketplace: 'مارکیٹ پلیس',
      blog: 'بلاگ',
      installation: 'انسٹالیشن',
      about: 'تعارف',
      requirements: 'ضروریات',
      download: 'ڈاؤن لوڈ',
      others: 'مزید',
      wiki: 'ویکی',
      communities: 'کمیونٹیز',
      support: 'سپورٹ',
      privacy: 'پرائیویسی',
      terms: 'شرائط',
      betaSite: 'بیٹا سائٹ دیکھیں',
    },
    noticeBanner: 'DeguOS دنیا کے تمام ممالک کے لیے دستیاب ہے سوائے جعلی ریاست (اسرائیل) کے',
    readMore: 'مزید پڑھیں',
    hero: {
      releaseLabel: 'DeguOS 26.12 ریلیز',
      title: 'فریمیئم، تیز اور محفوظ آپریٹنگ سسٹم۔',
      subtitle:
        'DeguOS آپ کو تیز اور صاف ڈیسک ٹاپ فراہم کرتا ہے جہاں ایپس فوراً کھلتی ہیں اور اپ ڈیٹس سسٹم کو سست نہیں کرتیں۔',
      cta: 'DeguOS 26.12 ڈاؤن لوڈ کریں',
      sectionTitle: 'روزمرہ رفتار اور حقیقی صارفین کے لیے تیار',
      sectionSubtitle:
        'بھاری سسٹمز کو چھوڑیں اور پہلے ہی بوٹ سے ہموار اور تیز ڈیسک ٹاپ کا تجربہ کریں۔',
    },
    marketplaceMessage:
      'ممبر اور امپیکٹ ڈسکاؤنٹس: UIK ممبران کو پاکستان میں 60–70% تک رعایت، جبکہ UIN اور MIN ممبران کو دنیا بھر میں 13–40% تک رعایت ملتی ہے۔ جو تنظیمیں اپنے منافع کا 30% یا اس سے زیادہ فلسطین کو عطیہ کرتی ہیں وہ 80–100% تک رعایت کی اہل ہو سکتی ہیں۔',
  },
};

const STORAGE_KEY = 'deguos_lang';

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: Translations;
  currentOption: LanguageOption;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar' || saved === 'ur') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const currentOption = LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    document.documentElement.lang = currentOption.code;
    document.documentElement.dir = currentOption.dir;
    try {
      localStorage.setItem(STORAGE_KEY, currentOption.code);
    } catch {
      // Ignore storage errors
    }
  }, [currentOption]);

  const setLang = (code: LangCode) => {
    setLangState(code);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang], currentOption }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
