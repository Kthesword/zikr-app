import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CATEGORIES, CategoryId, categoryForNow } from '../data/azkar';

const KEY = 'zikr:v1';

type Stored = { day: string; counts: Record<string, number>; category: CategoryId };

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** Per-dhikr counts that reset each day, plus the last opened category. */
export function useProgress() {
  const [ready, setReady] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [category, setCategory] = useState<CategoryId>(categoryForNow());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!raw) return;
        const s: Stored = JSON.parse(raw);
        if (s.day === today()) {
          setCounts(s.counts ?? {});
          if (s.category) setCategory(s.category);
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    const s: Stored = { day: today(), counts, category };
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  }, [ready, counts, category]);

  const increment = useCallback((id: string, max: number) => {
    setCounts((c) => ({ ...c, [id]: Math.min(max, (c[id] ?? 0) + 1) }));
  }, []);

  const reset = useCallback((id: string) => setCounts((c) => ({ ...c, [id]: 0 })), []);

  const resetCategory = useCallback((cat: CategoryId) => {
    const ids = CATEGORIES.find((c) => c.id === cat)!.items.map((i) => i.id);
    setCounts((c) => {
      const n = { ...c };
      ids.forEach((id) => delete n[id]);
      return n;
    });
  }, []);

  const resetAll = useCallback(() => setCounts({}), []);

  const progress = Object.fromEntries(
    CATEGORIES.map((c) => [
      c.id,
      { done: c.items.filter((i) => (counts[i.id] ?? 0) >= i.count).length, total: c.items.length },
    ]),
  ) as Record<CategoryId, { done: number; total: number }>;

  return { ready, counts, category, setCategory, increment, reset, resetCategory, resetAll, progress };
}
