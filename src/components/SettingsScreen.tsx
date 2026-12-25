import { ReactNode, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Category } from '../data/azkar';
import { ARABIC_SCALE, NOTES_SCALE, Settings, SIZES, TextSize } from '../hooks/useSettings';
import type { Lang, Strings } from '../i18n';
import { fonts } from '../theme';

type Props = {
  category: Category;
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  lang: Lang;
  onLang: (l: Lang) => void;
  t: Strings;
  onResetAll: () => void;
  onClose: () => void;
};

export function SettingsScreen({ visible, ...props }: Props & { visible: boolean }) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={props.onClose} statusBarTranslucent navigationBarTranslucent>
      <SettingsContent {...props} />
    </Modal>
  );
}

// Separate from the Modal so its state starts fresh each time settings opens.
function SettingsContent({ category, settings, onChange, lang, onLang, t, onResetAll, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const [resetStep, setResetStep] = useState<'idle' | 'confirm' | 'done'>('idle');
  const rtl = lang === 'ar';
  const s = t.settings;
  const { accent } = category;

  const heading = (text: string) => (
    <Text accessibilityRole="header" style={[styles.heading, rtl && styles.headingAr, { color: accent }]}>
      {text}
    </Text>
  );

  const toggle = (key: 'boldArabic' | 'showMeaning' | 'showSource' | 'vibration' | 'autoAdvance', label: string) => {
    const on = settings[key];
    return (
      <Pressable
        onPress={() => onChange({ [key]: !on })}
        accessibilityRole="switch"
        accessibilityState={{ checked: on }}
        aria-checked={on}
        accessibilityLabel={label}
        style={[styles.toggleRow, rtl && styles.rowReverse]}
      >
        <Text style={[styles.label, rtl && styles.labelAr]}>{label}</Text>
        <View style={[styles.track, on && { backgroundColor: accent }]}>
          <View style={[styles.knob, { left: on !== rtl ? 28 : 4 }, on && { backgroundColor: '#000' }]} />
        </View>
      </Pressable>
    );
  };

  const sizes = (key: 'arabicSize' | 'notesSize', label: string, glyph: string, fontFamily: string) => (
    <>
      <Text style={[styles.label, styles.sizeLabel, rtl && styles.labelAr]}>{label}</Text>
      <View style={[styles.choices, rtl && styles.rowReverse]}>
        {SIZES.map((size: TextSize, i) => (
          <Choice
            key={size}
            selected={settings[key] === size}
            accent={accent}
            label={`${label}: ${s.sizes[size]}`}
            onPress={() => onChange({ [key]: size })}
          >
            {(color) => <Text allowFontScaling={false} style={{ fontFamily, fontSize: 17 + i * 5, lineHeight: 56, color }}>{glyph}</Text>}
          </Choice>
        ))}
      </View>
    </>
  );

  const arabicPreview = 36 * ARABIC_SCALE[settings.arabicSize];
  const notesPreview = 16 * NOTES_SCALE[settings.notesSize];

  return (
    <LinearGradient colors={category.colors} style={styles.fill}>
      {/* Darkens the brighter gradients so the settings text stays readable */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.32)' }]} />
      <View style={[styles.header, rtl && styles.rowReverse, { paddingTop: insets.top + 12 }]}>
        <Text style={[styles.title, rtl && styles.titleAr]} numberOfLines={1} adjustsFontSizeToFit>
          {s.title}
        </Text>
        <Pressable onPress={onClose} hitSlop={8} style={styles.close} accessibilityRole="button" accessibilityLabel={s.close}>
          <MaterialCommunityIcons name="close-thick" size={32} color="#fff" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 40 }}
        showsVerticalScrollIndicator={false}
      >
        {heading(s.textSize)}
        <Text
          style={[
            styles.preview,
            { fontFamily: settings.boldArabic ? fonts.arabicBold : fonts.arabic, fontSize: arabicPreview, lineHeight: arabicPreview * 1.9 },
          ]}
        >
          سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
        </Text>
        <Text
          style={
            rtl
              ? [styles.previewNoteAr, { fontSize: notesPreview * 1.125, lineHeight: notesPreview * 2 }]
              : [styles.previewNote, { fontSize: notesPreview, lineHeight: notesPreview * 1.45 }]
          }
        >
          {s.previewNote}
        </Text>
        {sizes('arabicSize', s.arabicSize, 'ذكر', fonts.arabicBold)}
        {sizes('notesSize', s.notesSize, rtl ? 'أ' : 'A', rtl ? fonts.arabicBold : fonts.display)}
        {toggle('boldArabic', s.boldArabic)}

        {heading(s.show)}
        {/* The meaning is an English aid and is never shown in the Arabic interface */}
        {t.showMeaning && toggle('showMeaning', s.showMeaning)}
        {toggle('showSource', s.showSource)}

        {heading(s.counting)}
        {toggle('vibration', s.vibration)}
        {toggle('autoAdvance', s.autoAdvance)}

        {heading(s.language)}
        <View style={[styles.choices, rtl && styles.rowReverse]}>
          <Choice selected={lang === 'en'} accent={accent} label="English" onPress={() => onLang('en')}>
            {(color) => <Text style={{ fontFamily: fonts.display, fontSize: 26, letterSpacing: 1, color }}>English</Text>}
          </Choice>
          <Choice selected={lang === 'ar'} accent={accent} label="العربية" onPress={() => onLang('ar')}>
            {(color) => <Text style={{ fontFamily: fonts.arabicBold, fontSize: 22, lineHeight: 44, color }}>العربية</Text>}
          </Choice>
        </View>

        {heading(s.progress)}
        <Pressable
          onPress={() => {
            if (resetStep === 'confirm') onResetAll();
            setResetStep(resetStep === 'confirm' ? 'done' : 'confirm');
          }}
          disabled={resetStep === 'done'}
          accessibilityRole="button"
          style={[styles.toggleRow, rtl && styles.rowReverse]}
        >
          <Text style={[styles.label, rtl && styles.labelAr, resetStep === 'confirm' && { color: accent }]}>
            {resetStep === 'idle' ? s.resetAll : resetStep === 'confirm' ? s.resetConfirm : s.resetDone}
          </Text>
          <MaterialCommunityIcons
            name={resetStep === 'done' ? 'check-bold' : 'restart'}
            size={30}
            color={resetStep === 'idle' ? '#fff' : accent}
          />
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}

type ChoiceProps = {
  selected: boolean;
  accent: string;
  label: string;
  onPress: () => void;
  children: (color: string) => ReactNode;
};

function Choice({ selected, accent, label, onPress, children }: ChoiceProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      accessibilityLabel={label}
      style={[styles.choice, selected && { backgroundColor: accent }]}
    >
      {children(selected ? '#000' : '#fff')}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  rowReverse: { flexDirection: 'row-reverse' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 4 },
  title: { flex: 1, fontFamily: fonts.display, fontSize: 72, lineHeight: 76, letterSpacing: 1, color: '#fff' },
  titleAr: { fontFamily: fonts.arabicBold, fontSize: 48, lineHeight: 88, letterSpacing: 0, textAlign: 'right' },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  heading: { marginTop: 30, marginBottom: 6, fontSize: 13, fontWeight: '900', letterSpacing: 2.5 },
  headingAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 19, lineHeight: 34, letterSpacing: 0, textAlign: 'right' },
  preview: { color: '#fff', textAlign: 'right', writingDirection: 'rtl' },
  previewNote: { color: 'rgba(255,255,255,0.85)', fontWeight: '600', marginTop: 4 },
  previewNoteAr: { color: 'rgba(255,255,255,0.85)', fontFamily: fonts.arabicBold, textAlign: 'right', writingDirection: 'rtl' },
  label: { flex: 1, fontSize: 19, lineHeight: 25, fontWeight: '800', color: '#fff' },
  labelAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 21, lineHeight: 38, textAlign: 'right' },
  sizeLabel: { flex: 0, marginTop: 18, marginBottom: 8 },
  choices: { flexDirection: 'row', gap: 10, marginTop: 4 },
  choice: {
    flex: 1,
    height: 56,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 60, paddingVertical: 8 },
  track: { width: 60, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.35)' },
  knob: { position: 'absolute', top: 4, width: 28, height: 28, borderRadius: 14, backgroundColor: '#fff' },
});
