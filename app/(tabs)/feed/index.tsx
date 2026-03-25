import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FeaturedJobCard } from '@/components/cacador/featured-job-card';
import { FeedHeader } from '@/components/cacador/feed-header';
import { JobCardCompact } from '@/components/cacador/job-card-compact';
import { CacadorTheme } from '@/constants/cacador-theme';
import { FEED_VAGAS } from '@/src/mocks/vagas';

export default function FeedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { featured, rest } = useMemo(() => {
    const f = FEED_VAGAS.find((v) => v.isFeatured);
    const r = FEED_VAGAS.filter((v) => !v.isFeatured);
    return { featured: f, rest: r };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: CacadorTheme.background }}>
      <FeedHeader />
      <FlatList
        data={rest}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JobCardCompact vaga={item} />}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        ListHeaderComponent={
          <>
            <View style={{ paddingHorizontal: CacadorTheme.spaceLg, marginBottom: 20 }}>
              <Text style={{ fontSize: 26, fontWeight: '800', color: CacadorTheme.text }}>Suas Oportunidades</Text>
              <Text style={{ marginTop: 8, fontSize: 15, color: CacadorTheme.textSecondary, lineHeight: 22 }}>
                Curadoria inteligente baseada no seu perfil executivo.
              </Text>
              <View style={{ marginTop: 18, flexDirection: 'row', gap: 12 }}>
                <Pressable
                  onPress={() => router.push('/ajustes')}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingVertical: 10,
                    paddingHorizontal: 14,
                    borderRadius: CacadorTheme.radiusMd,
                    borderWidth: 1,
                    borderColor: CacadorTheme.mintBright,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <MaterialIcons name="tune" size={18} color={CacadorTheme.mintBright} />
                  <Text style={{ fontSize: 12, fontWeight: '800', color: CacadorTheme.mintBright, letterSpacing: 0.6 }}>
                    FILTROS
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {}}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingVertical: 10,
                    paddingHorizontal: 14,
                    borderRadius: CacadorTheme.radiusMd,
                    borderWidth: 1,
                    borderColor: CacadorTheme.mintBright,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <MaterialIcons name="auto-graph" size={18} color={CacadorTheme.mintBright} />
                  <Text style={{ fontSize: 12, fontWeight: '800', color: CacadorTheme.mintBright, letterSpacing: 0.6 }}>
                    RELEVÂNCIA
                  </Text>
                </Pressable>
              </View>
            </View>

            {featured ? (
              <>
                <FeaturedJobCard vaga={featured} />
                <View style={{ height: 20 }} />
              </>
            ) : null}
          </>
        }
        ListFooterComponent={
          <View
            style={{
              marginHorizontal: CacadorTheme.spaceLg,
              marginTop: 8,
              backgroundColor: CacadorTheme.card,
              borderRadius: CacadorTheme.radiusLg,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              padding: CacadorTheme.spaceMd,
            }}
          >
            <Text style={{ fontSize: 17, fontWeight: '800', color: CacadorTheme.text }}>Procurando algo específico?</Text>
            <Text style={{ marginTop: 8, fontSize: 14, color: CacadorTheme.textSecondary, lineHeight: 20 }}>
              Ative o radar personalizado para receber vagas alinhadas ao seu perfil em tempo real.
            </Text>
            <Pressable onPress={() => router.push('/ajustes')} style={{ marginTop: 14 }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: CacadorTheme.mintBright }}>
                Configurar Radar Personalizado
              </Text>
            </Pressable>
            <View
              style={{
                marginTop: 16,
                height: 100,
                borderRadius: CacadorTheme.radiusMd,
                backgroundColor: CacadorTheme.inputBg,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialIcons name="radar" size={40} color={CacadorTheme.textMuted} />
            </View>
          </View>
        }
      />
    </View>
  );
}
