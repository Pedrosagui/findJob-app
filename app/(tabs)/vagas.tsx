import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import { DarkUi } from '@/constants/theme';

export default function VagasScreen() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: DarkUi.background }}
      contentContainerStyle={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 }}
    >
      <Text style={{ fontSize: 40 }}>💼</Text>
      <Text style={{ fontSize: 20, fontWeight: '700', color: DarkUi.text }}>
        Vagas
      </Text>
      <Text style={{ fontSize: 15, color: DarkUi.textSecondary }}>
        Em breve — lista de vagas
      </Text>
      <Link href="/cadastro" style={{ marginTop: 24 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', color: DarkUi.accent }}>Abrir cadastro</Text>
      </Link>
    </ScrollView>
  );
}
