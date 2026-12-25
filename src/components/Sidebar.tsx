import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES, CategoryId } from '../data/azkar';
import { Star } from './Star';
import { fonts } from '../theme';
import type { Lang, Strings } from '../i18n';

export const RAIL_WIDTH = 76;
const EXPANDED_WIDTH = 272;

type Props = {
  open: boolean;
  active: CategoryId;
  progress: Record<CategoryId, { done: number; total: number }>;
  onToggle: () => void;
  onSelect: (id: CategoryId) => void;
  lang: Lang;
  t: Strings;
  onToggleLang: () => void;
  onSettings: () => void;
};

export function Sidebar({ open, active, progress, onToggle, onSelect, lang, t, onToggleLang, onSettings }: Props) {
  const insets = useSafeAreaInsets();
  const anim = useRef(new Animated.Value(open ? 1 : 0)).current;
  const rtl = lang === 'ar';
  const row = rtl ? styles.rowReverse : styles.row;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: open ? 1 : 0,
      duration: 320,
      easing: Easing.out(Easing.exp),
      useNativeDriver: false,
    }).start();
  }, [open, anim]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: [RAIL_WIDTH, EXPANDED_WIDTH] });
  const labelOpacity = anim.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0, 0, 1] });
  const scrimOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.55] });

  return (
    <>
      {/* Scrim: dims content while the sidebar is expanded, tap to collapse */}
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[StyleSheet.absoluteFill, { backgroundColor: '#000', opacity: scrimOpacity, zIndex: 10 }]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onToggle} accessibilityLabel="Close menu" />
      </Animated.View>

      <Animated.View
        style={[
          styles.rail,
          rtl ? { right: 0 } : { left: 0 },
          { width },
        ]}
      >
        {/* Fixed-width panel anchored to the rail's edge; the rail's width clips it when collapsed */}
        <View
          style={[
            styles.panel,
            rtl ? { right: 10, alignItems: 'flex-end' } : { left: 10, alignItems: 'flex-start' },
            { top: insets.top + 14, bottom: insets.bottom + 18 },
          ]}
        >
        <Pressable onPress={onToggle} style={styles.toggle} accessibilityRole="button" accessibilityLabel="Toggle menu">
          <MaterialCommunityIcons name={open ? 'close' : 'menu'} size={30} color="#fff" />
        </Pressable>

        <View style={styles.items}>
          {CATEGORIES.map((c) => {
            const isActive = c.id === active;
            const p = progress[c.id];
            const complete = p.total > 0 && p.done === p.total;
            return (
              <Pressable
                key={c.id}
                onPress={() => onSelect(c.id)}
                accessibilityRole="button"
                accessibilityLabel={`${c.title} azkar`}
                style={({ pressed }) => [row, styles.item, pressed && { transform: [{ scale: 0.96 }] }]}
              >
                <LinearGradient
                  colors={c.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.tile, isActive && styles.tileActive, isActive && { borderColor: c.accent }]}
                >
                  <MaterialCommunityIcons name={c.icon as any} size={28} color="#fff" />
                  {complete && (
                    <View style={[styles.badge, { backgroundColor: c.accent }]}>
                      <MaterialCommunityIcons name="check-bold" size={11} color="#000" />
                    </View>
                  )}
                </LinearGradient>
                <Animated.View
                  style={[styles.label, rtl ? { marginRight: 16 } : { marginLeft: 16 }, { opacity: labelOpacity }]}
                  pointerEvents="none"
                >
                  <Text
                    style={[rtl ? styles.labelTitleAr : styles.labelTitle, isActive && { color: c.accent }]}
                    numberOfLines={1}
                  >
                    {t.title(c)}
                  </Text>
                  <Text style={[styles.labelMeta, rtl && styles.labelMetaAr]}>{t.sidebarMeta(p.done, p.total)}</Text>
                </Animated.View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={onSettings}
          accessibilityRole="button"
          accessibilityLabel={t.settings.title}
          style={({ pressed }) => [row, styles.settingsBtn, pressed && { opacity: 0.7 }]}
        >
          <View style={styles.langBadge}>
            <MaterialCommunityIcons name="cog" size={28} color="#fff" />
          </View>
          <Animated.Text
            style={[
              rtl ? styles.langLabelAr : styles.settingsLabel,
              rtl ? { marginRight: 16 } : { marginLeft: 16 },
              { opacity: labelOpacity },
            ]}
            numberOfLines={1}
          >
            {t.settings.title}
          </Animated.Text>
        </Pressable>

        {/* Interface language — the azkar always stay in Arabic */}
        <Pressable
          onPress={onToggleLang}
          accessibilityRole="button"
          accessibilityLabel={rtl ? 'Switch to English' : 'Switch to Arabic'}
          style={({ pressed }) => [row, styles.langBtn, pressed && { opacity: 0.7 }]}
        >
          <View style={styles.langBadge}>
            <Text style={rtl ? styles.langBadgeEn : styles.langBadgeAr}>{rtl ? 'EN' : 'ع'}</Text>
          </View>
          <Animated.Text
            style={[
              rtl ? styles.langLabelEn : styles.langLabelAr,
              rtl ? { marginRight: 16 } : { marginLeft: 16 },
              { opacity: labelOpacity },
            ]}
            numberOfLines={1}
          >
            {t.switchTo}
          </Animated.Text>
        </Pressable>

        <View style={[row, styles.footer]}>
          <Star size={34} color="#fff" style={{ opacity: 0.9, marginHorizontal: 11 }} />
          <Animated.Text
            style={[
              rtl ? styles.brandAr : styles.brand,
              rtl ? { marginRight: 15 } : { marginLeft: 15 },
              { opacity: labelOpacity },
            ]}
            numberOfLines={1}
          >
            {t.brand}
          </Animated.Text>
        </View>
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  rail: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    zIndex: 20,
    backgroundColor: 'rgba(0,0,0,0.38)',
    // 'clip' stops the browser from scrolling this box when a wide child gets focus (web only)
    overflow: Platform.OS === 'web' ? ('clip' as 'hidden') : 'hidden',
  },
  panel: { position: 'absolute', width: EXPANDED_WIDTH - 20 },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowReverse: { flexDirection: 'row-reverse', alignItems: 'center' },
  toggle: {
    width: 56,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  items: { flex: 1, gap: 16, alignSelf: 'stretch' },
  item: { alignSelf: 'stretch' },
  tile: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
    opacity: 0.6,
  },
  tileActive: { opacity: 1, transform: [{ scale: 1.06 }] },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { flex: 1 },
  labelTitle: { fontFamily: fonts.display, fontSize: 30, color: '#fff', letterSpacing: 1, lineHeight: 32 },
  labelTitleAr: { fontFamily: fonts.arabicBold, fontSize: 22, color: '#fff', lineHeight: 40, textAlign: 'right' },
  labelMeta: { fontSize: 11, fontWeight: '800', color: 'rgba(255,255,255,0.55)', letterSpacing: 1.5 },
  labelMetaAr: { fontFamily: fonts.arabic, fontWeight: 'normal', fontSize: 13, letterSpacing: 0, textAlign: 'right' },
  langBtn: { alignSelf: 'stretch', marginBottom: 18 },
  langBadge: {
    width: 56,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsBtn: { alignSelf: 'stretch', marginBottom: 10 },
  settingsLabel: { fontFamily: fonts.display, fontSize: 26, color: '#fff', letterSpacing: 1 },
  langBadgeEn: { fontFamily: fonts.display, fontSize: 24, color: '#fff', letterSpacing: 1 },
  langBadgeAr: { fontFamily: fonts.arabicBold, fontSize: 24, color: '#fff', lineHeight: 40 },
  langLabelAr: { fontFamily: fonts.arabicBold, fontSize: 20, color: '#fff' },
  langLabelEn: { fontFamily: fonts.display, fontSize: 26, color: '#fff', letterSpacing: 1 },
  footer: { alignSelf: 'stretch' },
  brand: { fontFamily: fonts.display, fontSize: 28, color: '#fff', letterSpacing: 4 },
  brandAr: { fontFamily: fonts.arabicBold, fontSize: 26, color: '#fff' },
});
