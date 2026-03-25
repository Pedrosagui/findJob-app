import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MatchRichText } from '@/components/cacador/match-rich-text';
import { CacadorTheme } from '@/constants/cacador-theme';
import { getVagaById, getVagaDetalheExtra } from '@/src/mocks/vagas';

export default function VagaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const vaga = typeof id === 'string' ? getVagaById(id) : undefined;
  const det = vaga ? getVagaDetalheExtra(vaga.id) : undefined;

  if (!vaga || !det) {
    return (
      <View style={{ flex: 1, backgroundColor: CacadorTheme.background, paddingTop: insets.top + 12, paddingHorizontal: 20 }}>
        <Pressable onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <MaterialIcons name="arrow-back" size={24} color={CacadorTheme.text} />
          <Text style={{ color: CacadorTheme.text, fontSize: 16 }}>Voltar</Text>
        </Pressable>
        <Text style={{ marginTop: 40, color: CacadorTheme.textSecondary }}>Vaga não encontrada.</Text>
      </View>
    );
  }

  const pct = vaga.matchPercent;

  return (
    <View style={{ flex: 1, backgroundColor: CacadorTheme.background }}>
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 12,
          paddingBottom: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 1,
          borderBottomColor: CacadorTheme.border,
        }}
      >
        <Pressable onPress={() => router.back()} hitSlop={12} style={{ padding: 8 }}>
          <MaterialIcons name="arrow-back" size={24} color={CacadorTheme.text} />
        </Pressable>
        <Text style={{ flex: 1, textAlign: 'center', fontWeight: '800', color: CacadorTheme.mintBright, fontSize: 15 }}>
          Caçador de Vagas
        </Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable>
            <MaterialIcons name="share" size={22} color={CacadorTheme.textSecondary} />
          </Pressable>
          <Pressable>
            <MaterialIcons name="bookmark-border" size={22} color={CacadorTheme.textSecondary} />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100, paddingHorizontal: CacadorTheme.spaceLg }}>
        <Text style={{ marginTop: 8, fontSize: 11, fontWeight: '800', color: CacadorTheme.mintBright, letterSpacing: 1 }}>
          {(vaga.category ?? 'VAGA').toUpperCase()}
        </Text>
        <Text style={{ marginTop: 8, fontSize: 26, fontWeight: '800', color: CacadorTheme.text }}>{vaga.title}</Text>
        <Text style={{ marginTop: 8, fontSize: 15, color: CacadorTheme.textSecondary }}>
          {vaga.company} · {vaga.location}
        </Text>

        <View style={{ marginTop: 14, flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          {vaga.tags.map((t) => {
            const isMint = t.includes('FULL') || t.toUpperCase().includes('TIME');
            return (
              <View
                key={t}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 8,
                  backgroundColor: isMint ? CacadorTheme.mintBright : CacadorTheme.card,
                  borderWidth: isMint ? 0 : 1,
                  borderColor: CacadorTheme.border,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: '800',
                    color: isMint ? '#0B0E14' : CacadorTheme.text,
                  }}
                >
                  {t}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Match IA */}
        <LinearGradient
          colors={['rgba(124,58,237,0.35)', 'rgba(67,56,202,0.25)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            marginTop: 22,
            borderRadius: CacadorTheme.radiusLg,
            padding: 1,
          }}
        >
          <View
            style={{
              borderRadius: CacadorTheme.radiusLg - 1,
              backgroundColor: CacadorTheme.card,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <MaterialIcons name="psychology" size={22} color={CacadorTheme.mintBright} />
                <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.mintBright }}>
                  Match com IA: {pct}%
                </Text>
              </View>
              <MaterialIcons name="auto-awesome" size={20} color={CacadorTheme.mintBright} />
            </View>
            <View style={{ marginTop: 12 }}>
              <MatchRichText
                text={det.aiMatchText}
                baseColor={CacadorTheme.textSecondary}
                highlightColor={CacadorTheme.mintBright}
              />
            </View>
            <View style={{ marginTop: 16, flexDirection: 'row', gap: 8 }}>
              {[
                { k: 'HABILIDADES', v: det.statsMatch.habilidades },
                { k: 'EXPERIÊNCIA', v: det.statsMatch.experiencia },
                { k: 'SALÁRIO', v: det.statsMatch.salario },
              ].map((s) => (
                <View
                  key={s.k}
                  style={{
                    flex: 1,
                    backgroundColor: CacadorTheme.inputBg,
                    borderRadius: CacadorTheme.radiusSm,
                    padding: 10,
                    borderWidth: 1,
                    borderColor: CacadorTheme.border,
                  }}
                >
                  <Text style={{ fontSize: 9, fontWeight: '800', color: CacadorTheme.textMuted, letterSpacing: 0.5 }}>
                    {s.k}
                  </Text>
                  <Text style={{ marginTop: 4, fontSize: 12, fontWeight: '700', color: CacadorTheme.text }}>{s.v}</Text>
                </View>
              ))}
            </View>
          </View>
        </LinearGradient>

        {/* Sobre a vaga */}
        <View
          style={{
            marginTop: 16,
            padding: CacadorTheme.spaceMd,
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="info-outline" size={20} color={CacadorTheme.textSecondary} />
            <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>Sobre a vaga</Text>
          </View>
          <Text style={{ marginTop: 12, fontSize: 15, color: CacadorTheme.textSecondary, lineHeight: 22 }}>
            {det.sobreVaga}
          </Text>
        </View>

        {/* Informações gerais */}
        <View
          style={{
            marginTop: 12,
            padding: CacadorTheme.spaceMd,
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="payments" size={20} color={CacadorTheme.textSecondary} />
            <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>Informações Gerais</Text>
          </View>
          {det.informacoesRows.map((row) => (
            <View
              key={row.label}
              style={{
                marginTop: 16,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <Text style={{ fontSize: 14, color: CacadorTheme.textMuted }}>{row.label}</Text>
              <Text style={{ flex: 1, textAlign: 'right', fontSize: 14, fontWeight: '600', color: CacadorTheme.text }}>
                {row.value}
              </Text>
            </View>
          ))}
        </View>

        {/* Requisitos */}
        <View
          style={{
            marginTop: 12,
            padding: CacadorTheme.spaceMd,
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialIcons name="check-circle-outline" size={20} color={CacadorTheme.textSecondary} />
            <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>Requisitos</Text>
          </View>
          {det.requisitos.map((r) => (
            <View key={r} style={{ marginTop: 12, flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  marginTop: 7,
                  backgroundColor: CacadorTheme.mintBright,
                }}
              />
              <Text style={{ flex: 1, fontSize: 15, color: CacadorTheme.textSecondary, lineHeight: 22 }}>{r}</Text>
            </View>
          ))}
        </View>

        {/* Empresa */}
        <View
          style={{
            marginTop: 12,
            marginBottom: 8,
            flexDirection: 'row',
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            overflow: 'hidden',
          }}
        >
          <View style={{ width: 4, backgroundColor: CacadorTheme.mintBright }} />
          <View style={{ flex: 1, padding: CacadorTheme.spaceMd, flexDirection: 'row', gap: 12 }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: CacadorTheme.radiusSm,
                backgroundColor: '#FFFFFF',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialIcons name="apartment" size={28} color="#0B0E14" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>{vaga.company}</Text>
              <Text style={{ marginTop: 4, fontSize: 10, fontWeight: '800', color: CacadorTheme.textMuted, letterSpacing: 1 }}>
                {det.empresaTagline}
              </Text>
              <Pressable style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>Ver página da empresa</Text>
                <MaterialIcons name="open-in-new" size={16} color={CacadorTheme.mintBright} />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingBottom: insets.bottom + 12,
          paddingHorizontal: CacadorTheme.spaceLg,
          paddingTop: 12,
          backgroundColor: CacadorTheme.background,
          borderTopWidth: 1,
          borderTopColor: CacadorTheme.border,
          flexDirection: 'row',
          gap: 10,
        }}
      >
        <Pressable style={{ flex: 1 }} onPress={() => {}}>
          <LinearGradient
            colors={[CacadorTheme.gradientPurple, CacadorTheme.gradientBlue]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{
              borderRadius: CacadorTheme.radiusMd,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MaterialIcons name="bolt" size={22} color="#FFF" />
            <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 14 }}>Candidatura Simplificada</Text>
          </LinearGradient>
        </Pressable>
        <Pressable
          style={{
            width: 52,
            height: 52,
            borderRadius: CacadorTheme.radiusMd,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialIcons name="notifications-active" size={24} color={CacadorTheme.mintBright} />
        </Pressable>
      </View>
    </View>
  );
}
