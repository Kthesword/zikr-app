import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'zikr:settings';

export const SIZES = ['small', 'medium', 'large', 'xlarge'] as const;
export type TextSize = (typeof SIZES)[number];

/** Multipliers applied to the app's base font sizes. */
export const ARABIC_SCALE: Record<TextSize, number> = { small: 0.8, medium: 1, large: 1.25, xlarge: 1.5 };
export const NOTES_SCALE: Record<TextSize, number> = { small: 0.875, medium: 1, large: 1.25, xlarge: 1.5 };

export type Settings = {
  arabicSize: TextSize;
  notesSize: TextSize;
  boldArabic: boolean;
  showMeaning: boolean;
  showSource: boolean;
  vibration: boolean;
  autoAdvance: boolean;
};

export const DEFAULTS: Settings = {
  arabicSize: 'medium',
  notesSize: 'medium',
  boldArabic: false,
  showMeaning: true,
  showSource: true,
  vibration: true,
  autoAdvance: true,
};

/** Keeps only known, valid values, so older or damaged data can't break the app. */
function parse(raw: string): Settings {
  const saved = JSON.parse(raw) ?? {};
  const out: Record<string, unknown> = { ...DEFAULTS };
  for (const [k, def] of Object.entries(DEFAULTS)) {
    const v = saved[k];
    if (typeof def === 'boolean' ? typeof v === 'boolean' : SIZES.includes(v)) out[k] = v;
  }
  return out as Settings;
}

export function useSettings() {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setSettings(parse(raw));
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(settings)).catch(() => {});
  }, [ready, settings]);

  const update = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);

  return { ready, settings, update };
}
