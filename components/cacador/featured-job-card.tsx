import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { CacadorTheme } from '@/constants/cacador-theme';
import type { Vaga } from '@/src/mocks/vagas';

type Props = { vaga: Vaga };

export function FeaturedJobCard({ vaga }: Props) {
  const router = useRouter();

  return (
    <View
      style={{
        marginHorizontal: CacadorTheme.spaceLg,
        backgroundColor: CacadorTheme.card,
        borderRadius: CacadorTheme.radiusLg,
        borderWidth: 1,
        borderColor: CacadorTheme.border,
        overflow: 'hidden',
        flexDirection: 'row',
      }}
    >
      <View style={{ width: 5, backgroundColor: CacadorTheme.mintBright }} />
      <View style={{ flex: 1, padding: CacadorTheme.spaceMd }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: CacadorTheme.radiusSm,
              backgroundColor: CacadorTheme.inputBg,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: CacadorTheme.border,
            }}
          >
            <MaterialIcons name="work-outline" size={26} color={CacadorTheme.mintBright} />
          </View>
          <Text style={{ fontSize: 13, fontWeight: '800', color: CacadorTheme.mintBright }}>
            {vaga.matchPercent}% MATCH
          </Text>
        </View>

        <Text
          style={{
            marginTop: 6,
            fontSize: 10,
            fontWeight: '700',
            color: CacadorTheme.mintBright,
            letterSpacing: 1,
          }}
        >
          VAGA DESTAQUE
        </Text>
        <Text style={{ marginTop: 8, fontSize: 20, fontWeight: '800', color: CacadorTheme.text }}>
          {vaga.title}
        </Text>
        <Text
          style={{
            marginTop: 8,
            fontSize: 14,
            color: CacadorTheme.textSecondary,
            lineHeight: 20,
          }}
          numberOfLines={2}
        >
          {vaga.descriptionSnippet}
        </Text>

        <View style={{ marginTop: 14, gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="business" size={16} color={CacadorTheme.textMuted} />
            <Text style={{ fontSize: 13, color: CacadorTheme.textSecondary }}>{vaga.company}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="place" size={16} color={CacadorTheme.textMuted} />
            <Text style={{ fontSize: 13, color: CacadorTheme.textSecondary }}>{vaga.location}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="payments" size={16} color={CacadorTheme.textMuted} />
            <Text style={{ fontSize: 13, color: CacadorTheme.textSecondary }}>{vaga.salaryRange}</Text>
          </View>
        </View>

        <View
          style={{
            marginTop: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 12, color: CacadorTheme.textMuted }}>{vaga.postedAt}</Text>
          <Pressable onPress={() => router.push({ pathname: '/feed/[id]', params: { id: vaga.id } })}>
            <LinearGradient
              colors={[CacadorTheme.gradientPurple, CacadorTheme.gradientBlue]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{
                borderRadius: CacadorTheme.radiusMd,
                paddingVertical: 10,
                paddingHorizontal: 18,
              }}
            >
              <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 13 }}>Ver Vaga →</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
