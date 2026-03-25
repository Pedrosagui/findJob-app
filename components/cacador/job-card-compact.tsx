import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { CacadorTheme } from '@/constants/cacador-theme';
import type { Vaga } from '@/src/mocks/vagas';

type Props = { vaga: Vaga };

export function JobCardCompact({ vaga }: Props) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/feed/[id]', params: { id: vaga.id } })}
      style={({ pressed }) => ({
        marginHorizontal: CacadorTheme.spaceLg,
        marginBottom: 8,
        backgroundColor: CacadorTheme.card,
        borderRadius: CacadorTheme.radiusLg,
        borderWidth: 1,
        borderColor: CacadorTheme.border,
        padding: CacadorTheme.spaceMd,
        opacity: pressed ? 0.92 : 1,
      })}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.text, flex: 1, paddingRight: 8 }}>
          {vaga.title}
        </Text>
        <Text style={{ fontSize: 12, fontWeight: '800', color: CacadorTheme.mintBright }}>
          {vaga.matchPercent}% MATCH
        </Text>
      </View>

      <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <MaterialIcons name="business" size={15} color={CacadorTheme.textMuted} />
        <Text style={{ fontSize: 13, color: CacadorTheme.textSecondary }}>{vaga.company}</Text>
      </View>
      <View style={{ marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <MaterialIcons name="place" size={15} color={CacadorTheme.textMuted} />
        <Text style={{ fontSize: 13, color: CacadorTheme.textSecondary }}>{vaga.location}</Text>
      </View>

      <View style={{ marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {vaga.skills.slice(0, 4).map((s) => (
          <View
            key={s}
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 999,
              backgroundColor: CacadorTheme.inputBg,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
            }}
          >
            <Text style={{ fontSize: 11, color: CacadorTheme.textSecondary }}>{s}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 24, flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Text style={{ fontSize: 12, fontWeight: '800', color: CacadorTheme.mintBright, letterSpacing: 0.8 }}>
          DETALHES
        </Text>
      </View>
    </Pressable>
  );
}
