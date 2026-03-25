import React, { useCallback, useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';

const THUMB = 22;

type Props = {
  minimumValue: number;
  maximumValue: number;
  value: number;
  step?: number;
  onValueChange: (value: number) => void;
  minimumTrackTintColor: string;
  maximumTrackTintColor: string;
  thumbTintColor: string;
  style?: ViewStyle;
};

/**
 * Slider sem dependência nativa — evita erros de Metro com @react-native-community/slider
 * (ex.: dist/Slider.js ausente em algumas instalações no Windows).
 */
export function SimpleSlider({
  minimumValue,
  maximumValue,
  value,
  step = 1,
  onValueChange,
  minimumTrackTintColor,
  maximumTrackTintColor,
  thumbTintColor,
  style,
}: Props) {
  const [trackWidth, setTrackWidth] = useState(0);

  const snap = useCallback(
    (v: number) => {
      const s = Math.round(v / step) * step;
      return Math.min(maximumValue, Math.max(minimumValue, s));
    },
    [minimumValue, maximumValue, step]
  );

  const xToValue = useCallback(
    (locationX: number) => {
      const usable = Math.max(1, trackWidth - THUMB);
      const clampedX = Math.max(0, Math.min(locationX - THUMB / 2, usable));
      const ratio = clampedX / usable;
      const raw = minimumValue + ratio * (maximumValue - minimumValue);
      return snap(raw);
    },
    [minimumValue, maximumValue, trackWidth, snap]
  );

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => {
        if (trackWidth > 0) onValueChange(xToValue(e.nativeEvent.locationX));
      },
      onPanResponderMove: (e) => {
        if (trackWidth > 0) onValueChange(xToValue(e.nativeEvent.locationX));
      },
    })
  ).current;

  const fillRatio =
    trackWidth > 0 ? (value - minimumValue) / (maximumValue - minimumValue) : 0;

  const thumbLeft =
    trackWidth > 0
      ? ((value - minimumValue) / (maximumValue - minimumValue)) * Math.max(1, trackWidth - THUMB)
      : 0;

  return (
    <View
      style={[{ height: 44, justifyContent: 'center' }, style]}
      onLayout={(e: LayoutChangeEvent) => setTrackWidth(e.nativeEvent.layout.width)}
    >
      <View style={{ height: 4, borderRadius: 2, backgroundColor: maximumTrackTintColor }}>
        <View
          style={{
            height: 4,
            width: `${Math.max(0, Math.min(1, fillRatio)) * 100}%`,
            backgroundColor: minimumTrackTintColor,
            borderRadius: 2,
          }}
        />
      </View>
      <View {...panResponder.panHandlers} style={[StyleSheet.absoluteFillObject, { justifyContent: 'center' }]}>
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: thumbLeft,
            width: THUMB,
            height: THUMB,
            borderRadius: THUMB / 2,
            backgroundColor: thumbTintColor,
            top: '50%',
            marginTop: -THUMB / 2,
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 3,
          }}
        />
      </View>
    </View>
  );
}
