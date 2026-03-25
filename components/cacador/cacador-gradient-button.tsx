import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CacadorTheme } from '@/constants/cacador-theme';

type Props = {
  title: string;
  onPress: () => void;
  /** Texto escuro sobre gradiente claro (login) */
  textTone?: 'dark' | 'light';
  rightIcon?: React.ReactNode;
};

export function CacadorGradientButton({ title, onPress, textTone = 'dark', rightIcon }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
      <LinearGradient
        colors={[CacadorTheme.gradientStart, CacadorTheme.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.grad, { shadowColor: CacadorTheme.gradientEnd, shadowOpacity: 0.45, shadowRadius: 12 }]}
      >
        <View style={styles.row}>
          <Text style={[styles.text, textTone === 'dark' && styles.textDark, textTone === 'light' && styles.textLight]}>
            {title}
          </Text>
          {rightIcon}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  grad: {
    borderRadius: CacadorTheme.radiusMd,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  textDark: {
    color: CacadorTheme.gradientButtonText,
  },
  textLight: {
    color: '#FFFFFF',
  },
});
