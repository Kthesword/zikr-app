import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { Category } from '../data/azkar';
import { Star } from './Star';

function Layer({ category, animate }: { category: Category; animate: boolean }) {
  const opacity = useRef(new Animated.Value(animate ? 0 : 1)).current;
  const { width, height } = useWindowDimensions();

  useEffect(() => {
    if (!animate) return;
    Animated.timing(opacity, {
      toValue: 1,
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [animate, opacity]);

  const starSize = Math.max(width, height) * 0.95;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity }]} pointerEvents="none">
      <LinearGradient
        colors={category.colors}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Oversized star bleeding off the edge — the app's signature graphic */}
      <Star
        size={starSize}
        color="#FFFFFF"
        style={{
          position: 'absolute',
          right: -starSize * 0.45,
          bottom: -starSize * 0.3,
          opacity: 0.07,
        }}
      />
      <Star
        size={starSize * 0.6}
        color="#FFFFFF"
        stroke={3}
        style={{
          position: 'absolute',
          right: -starSize * 0.25,
          bottom: -starSize * 0.1,
          opacity: 0.12,
        }}
      />
    </Animated.View>
  );
}

/** Full-bleed gradient that cross-fades whenever the category changes. */
export function Background({ category }: { category: Category }) {
  const [stack, setStack] = useState<{ prev: Category | null; current: Category }>({
    prev: null,
    current: category,
  });

  useEffect(() => {
    setStack((s) => (s.current.id === category.id ? s : { prev: s.current, current: category }));
  }, [category]);

  return (
    <>
      {stack.prev && <Layer key={`prev-${stack.prev.id}`} category={stack.prev} animate={false} />}
      <Layer key={`cur-${stack.current.id}`} category={stack.current} animate={stack.prev !== null} />
    </>
  );
}
