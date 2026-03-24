import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { AppColors } from '@/constants/theme';

interface Props extends TextInputProps {
  label: string;
}

export function InputField({ label, ...props }: Props) {
  return (
    <View style={{ gap: 4, paddingVertical: 12 }}>
      <Text
        style={{
          fontSize: 11,
          fontWeight: '600',
          color: AppColors.textSecondary,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
        }}
      >
        {label}
      </Text>
      <TextInput
        style={{
          fontSize: 16,
          color: AppColors.textPrimary,
          paddingVertical: 4,
        }}
        placeholderTextColor={AppColors.textMuted}
        {...props}
      />
    </View>
  );
}
