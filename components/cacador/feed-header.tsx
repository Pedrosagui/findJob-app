import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { CacadorTheme } from '@/constants/cacador-theme';

type Props = {
  onMenuPress?: () => void;
  onBellPress?: () => void;
  onAvatarPress?: () => void;
};

export function FeedHeader({ onMenuPress, onBellPress, onAvatarPress }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: CacadorTheme.spaceLg,
        paddingVertical: 12,
      }}
    >
      <Pressable onPress={onMenuPress} hitSlop={12} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, padding: 4 })}>
        <MaterialIcons name="menu" size={26} color={CacadorTheme.mintBright} />
      </Pressable>
      <Text
        style={{
          flex: 1,
          textAlign: 'center',
          fontSize: 16,
          fontWeight: '800',
          color: CacadorTheme.mintBright,
          letterSpacing: 0.3,
        }}
        numberOfLines={1}
      >
        Caçador de Vagas
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Pressable onPress={onBellPress} hitSlop={12}>
          <MaterialIcons name="notifications-none" size={24} color={CacadorTheme.textSecondary} />
        </Pressable>
        <Pressable onPress={onAvatarPress}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: CacadorTheme.card,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MaterialIcons name="person" size={22} color={CacadorTheme.mintBright} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}
