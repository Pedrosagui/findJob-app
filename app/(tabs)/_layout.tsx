import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { DarkUi } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="vagas"
      screenOptions={{
        tabBarActiveTintColor: '#7DD3FC',
        tabBarInactiveTintColor: DarkUi.textMuted,
        tabBarStyle: {
          backgroundColor: DarkUi.background,
          borderTopColor: DarkUi.border,
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="vagas"
        options={{
          title: 'Vagas',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="briefcase.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="alertas"
        options={{
          title: 'Alertas',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="bell.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="salvas"
        options={{
          title: 'Salvas',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="bookmark.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="person.crop.circle.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
