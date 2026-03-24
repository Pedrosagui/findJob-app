import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { AppColors } from '@/constants/theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'danger';
}

export function AppButton({ title, onPress, variant = 'primary' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'outline' && styles.outline,
        variant === 'danger' && styles.danger,
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === 'primary' && styles.textWhite,
          variant === 'outline' && styles.textOutline,
          variant === 'danger' && styles.textDanger,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: AppColors.primary,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: AppColors.primary,
  },
  danger: {
    // no background — text-only destructive action
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  textWhite: {
    color: '#FFFFFF',
  },
  textOutline: {
    color: AppColors.primary,
  },
  textDanger: {
    color: AppColors.danger,
  },
});
