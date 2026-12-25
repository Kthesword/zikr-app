import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Category, CategoryId, Dhikr } from './data/azkar';

/**
 * Interface language. It only changes the app's own text (titles, labels, hints).
 * The azkar themselves are always shown in Arabic.
 */
export type Lang = 'en' | 'ar';

const KEY = 'zikr:lang';

const TAGLINES: Record<CategoryId, { en: string; ar: string }> = {
  salat: { en: 'After every prayer', ar: 'بعد كل صلاة' },
  morning: { en: 'After Fajr prayer', ar: 'بعد صلاة الفجر' },
  evening: { en: 'After Asr prayer', ar: 'بعد صلاة العصر' },
  sleep: { en: 'Before you sleep', ar: 'قبل النوم' },
};

const SOURCES_AR: Record<string, string> = {
  Muslim: 'مسلم',
  'Al-Bukhari': 'البخاري',
  'An-Nasa’i': 'النسائي',
  'Abu Dawud': 'أبو داود',
  'At-Tirmidhi': 'الترمذي',
  Ahmad: 'أحمد',
  'Al-Hakim': 'الحاكم',
  'Ibn Majah': 'ابن ماجه',
};

export const strings = {
  en: {
    title: (c: Category) => c.title.toUpperCase(),
    tagline: (c: Category) => TAGLINES[c.id].en.toUpperCase(),
    complete: (done: number, total: number) => `${done} OF ${total} COMPLETE`,
    of: (n: number) => `OF ${n}`,
    hint: 'TAP TO COUNT · HOLD TO RESET',
    hintDone: 'DONE · HOLD TO RESET',
    sidebarMeta: (done: number, total: number) => `${done}/${total} DONE`,
    brand: 'ZIKR',
    switchTo: 'العربية',
    note: (d: Dhikr) => d.note,
    source: (d: Dhikr) => d.source?.toUpperCase(),
    showMeaning: true,
    settings: {
      title: 'SETTINGS',
      close: 'Close settings',
      textSize: 'TEXT SIZE',
      previewNote: 'Glory and praise be to Allah.',
      arabicSize: 'Azkar',
      notesSize: 'Meaning and notes',
      sizes: { small: 'Small', medium: 'Medium', large: 'Large', xlarge: 'Extra large' },
      boldArabic: 'Bold azkar',
      show: 'SHOW',
      showMeaning: 'English meaning',
      showSource: 'Hadith source',
      counting: 'COUNTING',
      vibration: 'Vibrate',
      autoAdvance: 'Go to next when finished',
      language: 'LANGUAGE',
      progress: 'PROGRESS',
      resetAll: 'Reset all counts',
      resetConfirm: 'Tap again to reset all counts',
      resetDone: 'All counts reset',
    },
  },
  ar: {
    title: (c: Category) => c.arabicTitle,
    tagline: (c: Category) => TAGLINES[c.id].ar,
    complete: (done: number, total: number) => `أُنجز ${done} من ${total}`,
    of: (n: number) => `من ${n}`,
    hint: 'اضغط للعدّ · اضغط مطوّلاً للإعادة',
    hintDone: 'تمّ · اضغط مطوّلاً للإعادة',
    sidebarMeta: (done: number, total: number) => `${done}/${total} تمّ`,
    brand: 'ذِكر',
    switchTo: 'English',
    note: (d: Dhikr) => d.noteAr ?? d.note,
    source: (d: Dhikr) =>
      d.source ? 'رواه ' + d.source.split(', ').map((s) => SOURCES_AR[s] ?? s).join(' و') : undefined,
    showMeaning: false, // the English meaning is a translation aid; hide it in Arabic
    settings: {
      title: 'الإعدادات',
      close: 'إغلاق الإعدادات',
      textSize: 'حجم الخط',
      previewNote: 'هكذا تظهر الملاحظات والمصادر.',
      arabicSize: 'الأذكار',
      notesSize: 'الملاحظات والمصادر',
      sizes: { small: 'صغير', medium: 'متوسط', large: 'كبير', xlarge: 'كبير جداً' },
      boldArabic: 'خط عريض للأذكار',
      show: 'العرض',
      showMeaning: 'المعنى بالإنجليزية',
      showSource: 'مصدر الحديث',
      counting: 'العدّ',
      vibration: 'الاهتزاز',
      autoAdvance: 'الانتقال للتالي عند الإتمام',
      language: 'اللغة',
      progress: 'التقدّم',
      resetAll: 'إعادة كل العدّادات',
      resetConfirm: 'اضغط مرة أخرى للتأكيد',
      resetDone: 'أُعيدت كل العدّادات',
    },
  },
};

function deviceLang(): Lang {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function useLanguage() {
  const [lang, setLangState] = useState<Lang>(deviceLang());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => {
        if (v === 'en' || v === 'ar') setLangState(v);
      })
      .catch(() => {});
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    AsyncStorage.setItem(KEY, l).catch(() => {});
  }, []);

  return { lang, setLang, t: strings[lang], rtl: lang === 'ar' };
}

export type Strings = (typeof strings)['en'];
