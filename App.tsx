import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts, Amiri_400Regular, Amiri_700Bold } from '@expo-google-fonts/amiri';
import { BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue';

import { CategoryId, Dhikr, getCategory } from './src/data/azkar';
import { Background } from './src/components/Background';
import { Sidebar, RAIL_WIDTH } from './src/components/Sidebar';
import { DhikrPage } from './src/components/DhikrPage';
import { Counter } from './src/components/Counter';
import { SettingsScreen } from './src/components/SettingsScreen';
import { useSettings } from './src/hooks/useSettings';
import { useProgress } from './src/hooks/useProgress';
import { fonts } from './src/theme';
import { useLanguage } from './src/i18n';

function ZikrScreen() {
  const insets = useSafeAreaInsets();
  const { ready, counts, category: catId, setCategory, increment, reset, resetCategory, resetAll, progress } = useProgress();
  const { lang, setLang, t, rtl } = useLanguage();
  const { ready: settingsReady, settings, update: updateSettings } = useSettings();
  const category = getCategory(catId);
  const items = category.items;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pageWidth, setPageWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<Dhikr>>(null);

  const haptic = (fn: () => Promise<void>) => {
    if (settings.vibration && Platform.OS !== 'web') fn().catch(() => {});
  };

  // Open each category on its first unfinished dhikr.
  const firstOpen = useMemo(() => {
    const i = items.findIndex((d) => (counts[d.id] ?? 0) < d.count);
    return i === -1 ? 0 : i;
    // only recompute when the category (or readiness) changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catId, ready, lang]);

  useEffect(() => setIndex(firstOpen), [firstOpen, catId, lang]);

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i >= items.length) return;
      listRef.current?.scrollToOffset({ offset: i * pageWidth, animated: true });
      setIndex(i);
    },
    [items.length, pageWidth],
  );

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!pageWidth) return;
    const i = Math.round(e.nativeEvent.contentOffset.x / pageWidth);
    if (i !== index && i >= 0 && i < items.length) setIndex(i);
  };

  const current = items[Math.min(index, items.length - 1)];
  const value = counts[current.id] ?? 0;

  const tap = () => {
    if (value >= current.count) {
      goTo(index + 1);
      return;
    }
    const next = value + 1;
    increment(current.id, current.count);
    if (next >= current.count) {
      haptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
      if (settings.autoAdvance) setTimeout(() => goTo(index + 1), 450);
    } else {
      haptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
    }
  };

  const selectCategory = (id: CategoryId) => {
    setCategory(id);
    setSidebarOpen(false);
    haptic(() => Haptics.selectionAsync());
  };

  const p = progress[catId];

  if (!ready || !settingsReady) {
    return <View style={styles.fill} />;
  }

  return (
    <View style={styles.fill}>
      <StatusBar style="light" />
      <Background category={category} />

      <View
        style={[
          styles.main,
          rtl ? { marginRight: RAIL_WIDTH } : { marginLeft: RAIL_WIDTH },
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 },
        ]}
      >
        {/* Header — big, loud, no card */}
        <View style={[styles.header, rtl && styles.rowReverse]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.tagline, rtl && styles.taglineAr, { color: category.accent }]}>
              {t.tagline(category)}
            </Text>
            <Text style={rtl ? styles.titleAr : styles.title} numberOfLines={1} adjustsFontSizeToFit>
              {t.title(category)}
            </Text>
          </View>
          <Pressable
            onPress={() => {
              resetCategory(catId);
              goTo(0);
            }}
            hitSlop={12}
            accessibilityLabel="Reset this category"
            style={styles.resetBtn}
          >
            <MaterialCommunityIcons name="restart" size={26} color="rgba(255,255,255,0.8)" />
          </Pressable>
        </View>

        {/* Segmented progress — one bar per dhikr, tap to jump */}
        <View style={[styles.segments, rtl && styles.rowReverse]}>
          {items.map((d, i) => {
            const c = counts[d.id] ?? 0;
            const doneSeg = c >= d.count;
            return (
              <Pressable key={d.id} onPress={() => goTo(i)} style={styles.segmentHit} hitSlop={{ top: 10, bottom: 10 }}>
                <View
                  style={[
                    styles.segment,
                    doneSeg && { backgroundColor: category.accent },
                    !doneSeg && c > 0 && { backgroundColor: 'rgba(255,255,255,0.55)' },
                    i === index && styles.segmentActive,
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.progressText, rtl && styles.progressTextAr]}>{t.complete(p.done, p.total)}</Text>

        {/* Pager */}
        <View style={styles.pager} onLayout={(e) => setPageWidth(e.nativeEvent.layout.width)}>
          {pageWidth > 0 && (
            <FlatList
              key={`${catId}-${lang}`}
              inverted={rtl}
              ref={listRef}
              data={items}
              keyExtractor={(d) => d.id}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              initialScrollIndex={firstOpen}
              getItemLayout={(_, i) => ({ length: pageWidth, offset: pageWidth * i, index: i })}
              onScroll={onScroll}
              scrollEventThrottle={32}
              renderItem={({ item, index: i }) => (
                <DhikrPage
                  dhikr={item}
                  width={pageWidth}
                  accent={category.accent}
                  index={i}
                  total={items.length}
                  t={t}
                  rtl={rtl}
                  settings={settings}
                />
              )}
            />
          )}
        </View>

        {/* Controls */}
        <View style={[styles.controls, rtl && styles.rowReverse]}>
          <Pressable
            onPress={() => goTo(index - 1)}
            disabled={index === 0}
            style={[styles.navBtn, index === 0 && { opacity: 0.25 }]}
            accessibilityLabel="Previous"
          >
            <MaterialCommunityIcons name={rtl ? 'arrow-right-bold' : 'arrow-left-bold'} size={30} color="#fff" />
          </Pressable>
          <Counter
            value={value}
            target={current.count}
            accent={category.accent}
            t={t}
            rtl={rtl}
            onPress={tap}
            onLongPress={() => {
              reset(current.id);
              haptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy));
            }}
          />
          <Pressable
            onPress={() => goTo(index + 1)}
            disabled={index >= items.length - 1}
            style={[styles.navBtn, index >= items.length - 1 && { opacity: 0.25 }]}
            accessibilityLabel="Next"
          >
            <MaterialCommunityIcons name={rtl ? 'arrow-left-bold' : 'arrow-right-bold'} size={30} color="#fff" />
          </Pressable>
        </View>
      </View>

      <Sidebar
        open={sidebarOpen}
        active={catId}
        progress={progress}
        onToggle={() => setSidebarOpen((o) => !o)}
        onSelect={selectCategory}
        lang={lang}
        t={t}
        onToggleLang={() => {
          setLang(lang === 'ar' ? 'en' : 'ar');
          haptic(() => Haptics.selectionAsync());
        }}
        onSettings={() => {
          setSidebarOpen(false);
          setSettingsOpen(true);
        }}
      />

      <SettingsScreen
        visible={settingsOpen}
        category={category}
        settings={settings}
        onChange={(patch) => {
          updateSettings(patch);
          // Turning vibration on buzzes once, so the change can be felt.
          if (patch.vibration && Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
          else if (patch.vibration !== false) haptic(() => Haptics.selectionAsync());
        }}
        lang={lang}
        onLang={setLang}
        t={t}
        onResetAll={() => {
          resetAll();
          goTo(0);
        }}
        onClose={() => setSettingsOpen(false)}
      />
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ Amiri_400Regular, Amiri_700Bold, BebasNeue_400Regular });

  return (
    <SafeAreaProvider>
      {loaded ? (
        <ZikrScreen />
      ) : (
        <View style={[styles.fill, styles.loading]}>
          <ActivityIndicator color="#fff" size="large" />
        </View>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#04140A', overflow: Platform.OS === 'web' ? ('clip' as 'hidden') : 'hidden' },
  loading: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#0FA34A' },
  main: { flex: 1 },
  rowReverse: { flexDirection: 'row-reverse' },
  header: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 22 },
  tagline: { fontSize: 11, fontWeight: '900', letterSpacing: 2.5, marginTop: 6 },
  title: { fontFamily: fonts.display, fontSize: 84, lineHeight: 84, color: '#fff', marginTop: 2, letterSpacing: 1 },
  titleAr: { fontFamily: fonts.arabicBold, fontSize: 60, lineHeight: 110, color: '#fff', textAlign: 'right' },
  taglineAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 16, letterSpacing: 0, textAlign: 'right' },
  resetBtn: { padding: 6, marginTop: 4 },
  segments: { flexDirection: 'row', gap: 4, paddingHorizontal: 22, marginTop: 14 },
  segmentHit: { flex: 1, paddingVertical: 4 },
  segment: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.22)' },
  segmentActive: { height: 12, marginTop: -3, borderRadius: 4 },
  progressText: {
    paddingHorizontal: 22,
    marginTop: 6,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    color: 'rgba(255,255,255,0.6)',
  },
  progressTextAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 13, letterSpacing: 0, textAlign: 'right' },
  pager: { flex: 1, marginTop: 10 },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  navBtn: { width: 56, flexShrink: 1, minWidth: 30, height: 56, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
});
