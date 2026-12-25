import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Dhikr } from '../data/azkar';
import { fonts } from '../theme';
import type { Strings } from '../i18n';
import { ARABIC_SCALE, NOTES_SCALE, Settings } from '../hooks/useSettings';

// Keeps the longest single words inside the page at the largest setting.
const MAX_ARABIC = 68;

type Props = { dhikr: Dhikr; width: number; accent: string; index: number; total: number; t: Strings; rtl: boolean; settings: Settings };

export function DhikrPage({ dhikr, width, accent, index, total, t, rtl, settings }: Props) {
  const note = t.note(dhikr);
  const source = t.source(dhikr);
  // Short phrases get huge type; long supplications scale down but stay big.
  const len = dhikr.arabic.length;
  const base = len < 30 ? 52 : len < 90 ? 36 : len < 220 ? 28 : 24;
  const size = Math.min(MAX_ARABIC, base * ARABIC_SCALE[settings.arabicSize]);
  const k = NOTES_SCALE[settings.notesSize];
  const scaled = (fontSize: number, lineHeight: number) => ({ fontSize: fontSize * k, lineHeight: lineHeight * k });

  return (
    <ScrollView
      style={{ width }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.metaRow, rtl && { flexDirection: 'row-reverse' }]}>
        <Text style={[styles.index, { color: accent }]}>{String(index + 1).padStart(2, '0')}</Text>
        <Text style={styles.indexOf}>/ {String(total).padStart(2, '0')}</Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.times}>×{dhikr.count}</Text>
      </View>

      <Text style={[styles.arabic, settings.boldArabic && { fontFamily: fonts.arabicBold }, { fontSize: size, lineHeight: size * 1.9 }]}>{dhikr.arabic}</Text>

      {t.showMeaning && settings.showMeaning ? <Text style={[styles.meaning, scaled(16, 23)]}>{dhikr.meaning}</Text> : null}
      {note ? <Text style={[styles.note, rtl && styles.noteAr, rtl ? scaled(18, 32) : scaled(14, 20), { color: accent }]}>{note}</Text> : null}
      {source && settings.showSource ? <Text style={[styles.source, rtl && styles.sourceAr, rtl ? scaled(15, 27) : scaled(11, 16)]}>{source}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 24 },
  metaRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 6 },
  index: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46 },
  indexOf: { fontFamily: fonts.display, fontSize: 22, color: 'rgba(255,255,255,0.5)', marginLeft: 6, marginBottom: 4 },
  times: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46, color: '#fff' },
  arabic: {
    fontFamily: fonts.arabic,
    color: '#fff',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 6,
  },
  meaning: { marginTop: 18, fontWeight: '600', color: 'rgba(255,255,255,0.82)' },
  note: { marginTop: 10, fontWeight: '800' },
  noteAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', textAlign: 'right', writingDirection: 'rtl', marginTop: 16 },
  sourceAr: { fontFamily: fonts.arabic, fontWeight: 'normal', letterSpacing: 0, textAlign: 'right', writingDirection: 'rtl' },
  source: { marginTop: 12, fontWeight: '900', letterSpacing: 2, color: 'rgba(255,255,255,0.45)' },
});
