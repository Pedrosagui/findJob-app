import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

import { DarkUi } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  rightAccessory?: React.ReactNode;
};

export function DarkInputField({ label, icon, rightAccessory, style, ...props }: Props) {
  return (
    <View style={{ gap: 8 }}>
      <Text
        style={{
          fontSize: 11,
          fontWeight: '600',
          color: DarkUi.textSecondary,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
        }}
      >
        {label}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: DarkUi.inputBg,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: DarkUi.border,
          paddingHorizontal: 14,
          minHeight: 52,
        }}
      >
        <MaterialIcons name={icon} size={22} color={DarkUi.textSecondary} style={{ marginRight: 10 }} />
        <TextInput
          style={[
            {
              flex: 1,
              fontSize: 16,
              color: DarkUi.text,
              paddingVertical: 12,
            },
            style,
          ]}
          placeholderTextColor={DarkUi.textMuted}
          {...props}
        />
        {rightAccessory}
      </View>
    </View>
  );
}
