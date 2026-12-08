import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Dhikr } from '../data/azkar';
import { fonts } from '../theme';
import type { Strings } from '../i18n';

type Props = { dhikr: Dhikr; width: number; accent: string; index: number; total: number; t: Strings; rtl: boolean };

export function DhikrPage({ dhikr, width, accent, index, total, t, rtl }: Props) {
  const note = t.note(dhikr);
  const source = t.source(dhikr);
  // Short phrases get huge type; long supplications scale down but stay big.
  const len = dhikr.arabic.length;
  const size = len < 30 ? 52 : len < 90 ? 36 : len < 220 ? 28 : 24;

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

      <Text style={[styles.arabic, { fontSize: size, lineHeight: size * 1.9 }]}>{dhikr.arabic}</Text>

      {t.showMeaning ? <Text style={styles.meaning}>{dhikr.meaning}</Text> : null}
      {note ? <Text style={[styles.note, rtl && styles.noteAr, { color: accent }]}>{note}</Text> : null}
      {source ? <Text style={[styles.source, rtl && styles.sourceAr]}>{source}</Text> : null}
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
  meaning: { marginTop: 18, fontSize: 16, lineHeight: 23, fontWeight: '600', color: 'rgba(255,255,255,0.82)' },
  note: { marginTop: 10, fontSize: 14, lineHeight: 20, fontWeight: '800' },
  noteAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 18, lineHeight: 32, textAlign: 'right', writingDirection: 'rtl', marginTop: 16 },
  sourceAr: { fontFamily: fonts.arabic, fontWeight: 'normal', fontSize: 15, letterSpacing: 0, textAlign: 'right', writingDirection: 'rtl' },
  source: { marginTop: 12, fontSize: 11, fontWeight: '900', letterSpacing: 2, color: 'rgba(255,255,255,0.45)' },
});
