import React from 'react';
import { ScrollView, Text } from 'react-native';

import { DarkUi } from '@/constants/theme';

export default function AlertasScreen() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: DarkUi.background }}
      contentContainerStyle={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 }}
    >
      <Text style={{ fontSize: 40 }}>🔔</Text>
      <Text style={{ fontSize: 20, fontWeight: '700', color: DarkUi.text }}>
        Alertas
      </Text>
      <Text style={{ fontSize: 15, color: DarkUi.textSecondary }}>
        Em breve — alertas de novas vagas
      </Text>
    </ScrollView>
  );
}
