import { StyleProp, View, ViewStyle } from 'react-native';

type Props = {
  size: number;
  color: string;
  /** When set, draws an outlined star (Rub el Hizb) instead of a filled one. */
  stroke?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Eight-pointed star built from two overlapping squares — the same shape as the app icon.
 */
export function Star({ size, color, stroke, style }: Props) {
  const side = size / Math.SQRT2;
  const square: ViewStyle = {
    position: 'absolute',
    width: side,
    height: side,
    left: (size - side) / 2,
    top: (size - side) / 2,
    borderRadius: side * 0.04,
    ...(stroke ? { borderWidth: stroke, borderColor: color } : { backgroundColor: color }),
  };
  return (
    <View style={[{ width: size, height: size }, style]} pointerEvents="none" needsOffscreenAlphaCompositing>
      <View style={square} />
      <View style={[square, { transform: [{ rotate: '45deg' }] }]} />
    </View>
  );
}
