import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MatchRichText } from '@/components/cacador/match-rich-text';
import { CacadorTheme } from '@/constants/cacador-theme';
import {
  CONCIERGE_TIP,
  HISTORICO_RECENTE,
  PROXIMOS_EVENTOS,
  STATUS_GREETING,
  STATUS_RESUMO,
} from '@/src/mocks/status';

function badgeStyle(status: (typeof HISTORICO_RECENTE)[0]['status']) {
  switch (status) {
    case 'ENTREVISTA':
      return { bg: 'rgba(0,245,212,0.15)', color: CacadorTheme.mintBright };
    case 'EM ANÁLISE':
      return { bg: CacadorTheme.inputBg, color: CacadorTheme.textMuted };
    case 'ENCERRADO':
      return { bg: 'rgba(248,113,113,0.12)', color: CacadorTheme.danger };
    default:
      return { bg: CacadorTheme.inputBg, color: CacadorTheme.textSecondary };
  }
}

export default function StatusScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: CacadorTheme.backgroundStatus }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: insets.bottom + 28,
          paddingHorizontal: CacadorTheme.spaceLg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View
          style={{
            paddingTop: insets.top + 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <Pressable>
            <MaterialIcons name="menu" size={26} color={CacadorTheme.mintBright} />
          </Pressable>
          <Text style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '800', color: CacadorTheme.mintBright }}>
            Caçador de Vagas
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <MaterialIcons name="notifications-none" size={24} color={CacadorTheme.textSecondary} />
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
          </View>
        </View>

        <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.mintBright, letterSpacing: 1 }}>
          {STATUS_GREETING.label}
        </Text>
        <Text style={{ marginTop: 8, fontSize: 28, fontWeight: '800', color: CacadorTheme.text }}>{STATUS_GREETING.title}</Text>
        <Text style={{ marginTop: 8, fontSize: 15, color: CacadorTheme.textMuted, lineHeight: 22 }}>{STATUS_GREETING.subtitle}</Text>

        {/* Total aplicadas */}
        <View style={{ marginTop: 20 }}>
          <LinearGradient
            colors={[CacadorTheme.statusBlue, '#152a9e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: CacadorTheme.radiusLg,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: '600' }}>Total Aplicadas</Text>
            <Text style={{ marginTop: 8, fontSize: 42, fontWeight: '800', color: '#FFFFFF' }}>
              {STATUS_RESUMO.totalAplicadas}
            </Text>
            <Text style={{ marginTop: 4, fontSize: 14, color: CacadorTheme.mintBright, fontWeight: '700' }}>
              {STATUS_RESUMO.variacaoMes} este mês
            </Text>
          </LinearGradient>
        </View>

        {/* Grid 2 colunas */}
        <View style={{ marginTop: 12, flexDirection: 'row', gap: 12 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: CacadorTheme.card,
              borderRadius: CacadorTheme.radiusLg,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <Text style={{ fontSize: 12, color: CacadorTheme.textMuted }}>Entrevistas</Text>
            <Text style={{ marginTop: 6, fontSize: 28, fontWeight: '800', color: CacadorTheme.mintBright }}>
              {String(STATUS_RESUMO.entrevistas).padStart(2, '0')}
            </Text>
            <Text style={{ marginTop: 8, fontSize: 12, color: CacadorTheme.textMuted, lineHeight: 18 }}>
              {STATUS_RESUMO.entrevistasSemana}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: CacadorTheme.card,
              borderRadius: CacadorTheme.radiusLg,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <Text style={{ fontSize: 12, color: CacadorTheme.textMuted }}>Perfil em Alta</Text>
            <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: CacadorTheme.text }}>
                Relevância {STATUS_RESUMO.relevanciaPercent}%
              </Text>
              <MaterialIcons name="trending-up" size={22} color={CacadorTheme.mintBright} />
            </View>
            <View style={{ marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
              {[0.6, 0.4, 0.85, 0.5].map((h, i) => (
                <View
                  key={i}
                  style={{
                    width: 8 * (i + 1),
                    height: 4 + h * 22,
                    borderRadius: 1,
                    backgroundColor: CacadorTheme.mintBright,
                    opacity: 0.6 + i * 0.1,
                  }}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Dica do Concierge */}
        <LinearGradient
          colors={['rgba(124,58,237,0.35)', 'rgba(67,56,202,0.2)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ marginTop: 16, borderRadius: CacadorTheme.radiusLg, padding: 1 }}
        >
          <View
            style={{
              borderRadius: CacadorTheme.radiusLg - 1,
              backgroundColor: CacadorTheme.card,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: CacadorTheme.radiusSm,
                  backgroundColor: CacadorTheme.inputBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MaterialIcons name="smart-toy" size={26} color={CacadorTheme.mintBright} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>{CONCIERGE_TIP.title}</Text>
                <View style={{ marginTop: 8 }}>
                  <MatchRichText
                    text={CONCIERGE_TIP.body}
                    baseColor={CacadorTheme.textSecondary}
                    highlightColor={CacadorTheme.mintBright}
                    fontSize={14}
                    lineHeight={20}
                  />
                </View>
                <Pressable
                  onPress={() => Alert.alert('Concierge', 'Fluxo de otimização em breve.')}
                  style={{ marginTop: 14, alignSelf: 'flex-start' }}
                >
                  <View
                    style={{
                      backgroundColor: CacadorTheme.mintBright,
                      paddingVertical: 10,
                      paddingHorizontal: 18,
                      borderRadius: CacadorTheme.radiusMd,
                    }}
                  >
                    <Text style={{ fontWeight: '800', color: '#0B0E14', fontSize: 14 }}>Otimizar Agora</Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Histórico */}
        <View style={{ marginTop: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.text }}>Histórico Recente</Text>
          <Pressable onPress={() => Alert.alert('Histórico', 'Lista completa em breve.')}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: CacadorTheme.mintBright }}>VER TODOS</Text>
          </Pressable>
        </View>

        {HISTORICO_RECENTE.map((item) => {
          const b = badgeStyle(item.status);
          return (
            <View
              key={item.id}
              style={{
                marginTop: 12,
                backgroundColor: CacadorTheme.card,
                borderRadius: CacadorTheme.radiusLg,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                padding: CacadorTheme.spaceMd,
              }}
            >
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: CacadorTheme.radiusSm,
                    backgroundColor: '#FFFFFF',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MaterialIcons name="business" size={24} color="#0B0E14" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.text }}>{item.title}</Text>
                  <Text style={{ marginTop: 4, fontSize: 13, color: CacadorTheme.textMuted }}>
                    {item.company} · {item.location}
                  </Text>
                  {item.subtitle ? (
                    <Text style={{ marginTop: 16, fontSize: 12, color: CacadorTheme.textMuted }}>{item.subtitle}</Text>
                  ) : null}
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: b.bg }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: b.color }}>{item.status}</Text>
                  </View>
                  <Text style={{ marginTop: 8, fontSize: 12, color: CacadorTheme.textMuted }}>{item.date}</Text>
                </View>
              </View>
              <View style={{ marginTop: 12, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 4 }}>
                <MaterialIcons name="chevron-right" size={20} color={CacadorTheme.textMuted} />
              </View>
            </View>
          );
        })}

        {/* Próximos eventos */}
        <Text style={{ marginTop: 28, fontSize: 15, fontWeight: '800', color: CacadorTheme.text }}>Próximos Eventos</Text>
        {PROXIMOS_EVENTOS.map((ev) => (
          <View
            key={ev.id}
            style={{
              marginTop: 12,
              flexDirection: 'row',
              backgroundColor: CacadorTheme.card,
              borderRadius: CacadorTheme.radiusLg,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              overflow: 'hidden',
            }}
          >
            <View style={{ width: 4, backgroundColor: CacadorTheme.mintBright }} />
            <View style={{ padding: 14, flexDirection: 'row', gap: 16, flex: 1 }}>
              <View style={{ alignItems: 'center', minWidth: 48 }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.mintBright }}>{ev.monthLabel}</Text>
                <Text style={{ fontSize: 22, fontWeight: '800', color: CacadorTheme.text }}>{ev.dayLabel}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.text }}>{ev.title}</Text>
                <Text style={{ marginTop: 6, fontSize: 13, color: CacadorTheme.textMuted }}>{ev.detail}</Text>
              </View>
            </View>
          </View>
        ))}

        <Pressable
          onPress={() => Alert.alert('Mentor AI', 'Agendamento em breve.')}
          style={({ pressed }) => ({
            marginTop: 20,
            borderWidth: 1,
            borderColor: CacadorTheme.mintBright,
            borderRadius: CacadorTheme.radiusMd,
            paddingVertical: 14,
            alignItems: 'center',
            opacity: pressed ? 0.85 : 1,
          })}
        >
          <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.mintBright }}>Agendar Mentor AI</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
