import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CacadorTheme } from '@/constants/cacador-theme';
import { SimpleSlider } from '@/components/ui/simple-slider';

const LOCS = ['Remoto', 'Híbrido', 'Presencial'] as const;
const CONTRATOS = ['CLT', 'PJ / Freelance', 'Estágio'] as const;

const SETORES = [
  { id: 'tec', label: 'Tecnologia', icon: 'code' as const },
  { id: 'des', label: 'Design', icon: 'palette' as const },
  { id: 'mkt', label: 'Marketing', icon: 'trending-up' as const },
  { id: 'fin', label: 'Finanças', icon: 'account-balance' as const },
];

function fmtSalaryK(k: number) {
  return `R$ ${(k * 1000).toLocaleString('pt-BR')},00+`;
}

export default function AjustesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [loc, setLoc] = useState<(typeof LOCS)[number]>('Remoto');
  const [contrato, setContrato] = useState<(typeof CONTRATOS)[number]>('PJ / Freelance');
  const [salaryK, setSalaryK] = useState(12);
  const [setorSel, setSetorSel] = useState<Record<string, boolean>>({
    tec: true,
    des: true,
    mkt: false,
    fin: false,
  });
  const [alertas, setAlertas] = useState(true);

  function Pill({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) {
    return (
      <Pressable
        onPress={onPress}
        style={{
          paddingVertical: 10,
          paddingHorizontal: 14,
          borderRadius: 999,
          backgroundColor: selected ? CacadorTheme.mintBright : CacadorTheme.inputBg,
          borderWidth: selected ? 0 : 1,
          borderColor: CacadorTheme.border,
        }}
      >
        <Text
          style={{
            fontSize: 13,
            fontWeight: '700',
            color: selected ? '#0B0E14' : CacadorTheme.textMuted,
          }}
        >
          {label}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: CacadorTheme.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: CacadorTheme.spaceLg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            paddingTop: insets.top + 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <Pressable onPress={() => router.push('/feed/index')} hitSlop={12}>
            <MaterialIcons name="arrow-back" size={24} color={CacadorTheme.mintBright} />
          </Pressable>
          <Text style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '800', color: CacadorTheme.mintBright }}>
            Caçador de Vagas
          </Text>
          <Text style={{ width: 72, textAlign: 'right', fontSize: 10, fontWeight: '800', color: CacadorTheme.labelMuted }}>
            AJUSTES
          </Text>
        </View>

        <Text style={{ fontSize: 26, fontWeight: '800', color: CacadorTheme.text }}>Preferências de Busca</Text>
        <Text style={{ marginTop: 8, fontSize: 15, color: CacadorTheme.textMuted, lineHeight: 22 }}>
          Refine seus critérios para receber as melhores oportunidades de curadoria.
        </Text>

        {/* Localização */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="place" size={18} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              LOCALIZAÇÃO
            </Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {LOCS.map((l) => (
              <Pill key={l} label={l} selected={loc === l} onPress={() => setLoc(l)} />
            ))}
          </View>
        </View>

        {/* Contratação */}
        <View style={{ marginTop: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="work-outline" size={18} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              TIPO DE CONTRATAÇÃO
            </Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {CONTRATOS.map((c) => (
              <Pill key={c} label={c} selected={contrato === c} onPress={() => setContrato(c)} />
            ))}
          </View>
        </View>

        {/* Salário */}
        <View
          style={{
            marginTop: 24,
            padding: CacadorTheme.spaceMd,
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="payments" size={18} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              PRETENSÃO SALARIAL
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: CacadorTheme.text }}>{fmtSalaryK(salaryK)}</Text>
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 6,
                backgroundColor: 'rgba(0,245,212,0.12)',
              }}
            >
              <Text style={{ fontSize: 10, fontWeight: '800', color: CacadorTheme.mintBright }}>MENSAL</Text>
            </View>
          </View>
          <SimpleSlider
            style={{ width: '100%', marginTop: 8 }}
            minimumValue={2}
            maximumValue={30}
            step={1}
            value={salaryK}
            onValueChange={setSalaryK}
            minimumTrackTintColor={CacadorTheme.mintBright}
            maximumTrackTintColor="rgba(255,255,255,0.12)"
            thumbTintColor={CacadorTheme.mintBright}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, color: CacadorTheme.textMuted }}>R$ 2k</Text>
            <Text style={{ fontSize: 12, color: CacadorTheme.textMuted }}>R$ 30k+</Text>
          </View>
        </View>

        {/* Setores */}
        <View style={{ marginTop: 24 }}>
          <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8, marginBottom: 12 }}>
            SETORES DE INTERESSE
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {SETORES.map((s) => {
              const on = setorSel[s.id];
              return (
                <Pressable
                  key={s.id}
                  onPress={() => setSetorSel((prev) => ({ ...prev, [s.id]: !prev[s.id] }))}
                  style={{
                    width: '47%',
                    aspectRatio: 1.4,
                    borderRadius: CacadorTheme.radiusMd,
                    backgroundColor: CacadorTheme.card,
                    borderWidth: 1,
                    borderColor: on ? CacadorTheme.mintBright : CacadorTheme.border,
                    padding: 14,
                    justifyContent: 'center',
                  }}
                >
                  <MaterialIcons name={s.icon} size={28} color={CacadorTheme.mintBright} />
                  <Text style={{ marginTop: 10, fontSize: 14, fontWeight: '800', color: CacadorTheme.text }}>{s.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Alertas */}
        <View
          style={{
            marginTop: 24,
            flexDirection: 'row',
            alignItems: 'center',
            padding: CacadorTheme.spaceMd,
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            gap: 14,
          }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: CacadorTheme.radiusSm,
              backgroundColor: CacadorTheme.gradientBlue,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MaterialIcons name="notifications-active" size={26} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>Alertas em Tempo Real</Text>
            <Text style={{ marginTop: 4, fontSize: 13, color: CacadorTheme.textMuted }}>
              Notificar quando novas vagas ideais surgirem.
            </Text>
          </View>
          <Switch
            value={alertas}
            onValueChange={setAlertas}
            trackColor={{ false: CacadorTheme.inputBg, true: 'rgba(0,245,212,0.35)' }}
            thumbColor={alertas ? CacadorTheme.mintBright : '#64748B'}
          />
        </View>
      </ScrollView>
    </View>
  );
}
