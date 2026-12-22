import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { fonts } from '../theme';
import type { Strings } from '../i18n';

type Props = {
  value: number;
  target: number;
  accent: string;
  t: Strings;
  rtl: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

const SIZE = 168;

/** Giant tap target. Fills up like a vessel as the count grows. */
export function Counter({ value, target, accent, t, rtl, onPress, onLongPress }: Props) {
  const fill = useRef(new Animated.Value(value / target)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const done = value >= target;

  useEffect(() => {
    Animated.timing(fill, {
      toValue: Math.min(1, value / target),
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [value, target, fill]);

  const pulse = () => {
    scale.setValue(0.9);
    Animated.spring(scale, { toValue: 1, friction: 4, tension: 180, useNativeDriver: true }).start();
  };

  const height = fill.interpolate({ inputRange: [0, 1], outputRange: [0, SIZE] });

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={() => {
          pulse();
          onPress();
        }}
        onLongPress={onLongPress}
        delayLongPress={600}
        accessibilityRole="button"
        accessibilityLabel={`Count ${value} of ${target}. Tap to count, hold to reset.`}
      >
        <Animated.View style={[styles.circle, { transform: [{ scale }] }]}>
          <Animated.View style={[styles.fill, { height, backgroundColor: accent }]} />
          {done ? (
            <MaterialCommunityIcons name="check-bold" size={84} color="#000" />
          ) : (
            <>
              <Text style={styles.value}>{value}</Text>
              <Text style={[styles.target, rtl && styles.targetAr]}>{t.of(target)}</Text>
            </>
          )}
        </Animated.View>
      </Pressable>
      <Text style={[styles.hint, rtl && styles.hintAr]}>{done ? t.hintDone : t.hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fixed to the circle's width so the longer hint can't push the nav arrows off screen.
  wrap: { width: SIZE, alignItems: 'center' },
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: 'rgba(0,0,0,0.28)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  value: {
    fontFamily: fonts.display,
    fontSize: 92,
    lineHeight: 96,
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowRadius: 8,
  },
  target: { fontSize: 12, fontWeight: '900', color: 'rgba(255,255,255,0.85)', letterSpacing: 2, marginTop: -6 },
  targetAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 15, letterSpacing: 0, marginTop: -10 },
  hintAr: { fontFamily: fonts.arabicBold, fontWeight: 'normal', fontSize: 13, letterSpacing: 0 },
  hint: { width: SIZE + 72, textAlign: 'center', marginTop: 12, fontSize: 10, fontWeight: '800', color: 'rgba(255,255,255,0.55)', letterSpacing: 2 },
});
