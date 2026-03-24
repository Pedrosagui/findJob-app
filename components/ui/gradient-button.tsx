import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DarkUi } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  /** 'light' = texto claro (ex.: Criar Conta); 'dark' = texto escuro sobre gradiente (ex.: Salvar) */
  textTone?: 'light' | 'dark';
  rightIcon?: React.ReactNode;
};

export function GradientButton({ title, onPress, textTone = 'light', rightIcon }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.88 : 1 }]}>
      <LinearGradient
        colors={[DarkUi.gradientStart, DarkUi.gradientEnd]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      >
        <View style={styles.row}>
          <Text style={[styles.text, textTone === 'dark' && styles.textDark]}>{title}</Text>
          {rightIcon}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  textDark: {
    color: '#0F172A',
  },
});
