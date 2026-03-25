import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CacadorGradientButton } from '@/components/cacador/cacador-gradient-button';
import { CacadorTheme } from '@/constants/cacador-theme';
import { useAuth } from '@/context/auth-context';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function handleEntrar() {
    login();
    router.replace('/feed/index');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: CacadorTheme.backgroundLogin }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 32,
          paddingBottom: insets.bottom + 28,
          paddingHorizontal: CacadorTheme.spaceLg,
        }}
      >
        <Text
          style={{
            fontSize: 26,
            fontWeight: '800',
            color: CacadorTheme.text,
            textAlign: 'center',
            letterSpacing: 0.3,
          }}
        >
          Caçador de Vagas
        </Text>
        <Text
          style={{
            marginTop: 10,
            fontSize: 15,
            color: CacadorTheme.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
            paddingHorizontal: 8,
          }}
        >
          Seu concierge digital para oportunidades exclusivas.
        </Text>

        <View
          style={{
            marginTop: 36,
            backgroundColor: CacadorTheme.cardAlt,
            borderRadius: CacadorTheme.radiusLg,
            padding: CacadorTheme.spaceLg,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            gap: 20,
          }}
        >
          {/* E-mail */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: '700',
                color: CacadorTheme.labelMuted,
                letterSpacing: 0.9,
              }}
            >
              E-MAIL CORPORATIVO
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: CacadorTheme.inputBg,
                borderRadius: CacadorTheme.radiusMd,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                paddingHorizontal: 14,
                minHeight: 52,
              }}
            >
              <MaterialIcons name="alternate-email" size={22} color={CacadorTheme.textSecondary} />
              <TextInput
                style={{
                  flex: 1,
                  marginLeft: 10,
                  fontSize: 16,
                  color: CacadorTheme.text,
                  paddingVertical: 12,
                }}
                placeholder="nome@empresa.com"
                placeholderTextColor={CacadorTheme.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {/* Senha */}
          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '700',
                  color: CacadorTheme.labelMuted,
                  letterSpacing: 0.9,
                }}
              >
                SENHA DE ACESSO
              </Text>
              <Pressable onPress={() => Alert.alert('Recuperação', 'Fluxo em desenvolvimento.')}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: CacadorTheme.link }}>ESQUECEU?</Text>
              </Pressable>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: CacadorTheme.inputBg,
                borderRadius: CacadorTheme.radiusMd,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                paddingHorizontal: 14,
                minHeight: 52,
              }}
            >
              <MaterialIcons name="lock-outline" size={22} color={CacadorTheme.textSecondary} />
              <TextInput
                style={{
                  flex: 1,
                  marginLeft: 10,
                  fontSize: 16,
                  color: CacadorTheme.text,
                  paddingVertical: 12,
                }}
                placeholder="••••••••••••"
                placeholderTextColor={CacadorTheme.textMuted}
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
              />
            </View>
          </View>

          <CacadorGradientButton title="ACESSAR TERMINAL" onPress={handleEntrar} textTone="dark" />

          <Pressable
            onPress={() => Alert.alert('Google', 'Login social em desenvolvimento.')}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              backgroundColor: CacadorTheme.inputBg,
              borderRadius: CacadorTheme.radiusMd,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              paddingVertical: 14,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <MaterialCommunityIcons name="google" size={22} color="#FFFFFF" />
            <Text style={{ fontSize: 13, fontWeight: '800', color: CacadorTheme.text, letterSpacing: 0.6 }}>
              ENTRAR COM GOOGLE
            </Text>
          </Pressable>
        </View>

        <View style={{ marginTop: 32, alignItems: 'center' }}>
          <Text style={{ fontSize: 15, color: CacadorTheme.text }}>
            Novo no Caçador?{' '}
            <Text
              onPress={() => router.push('/cadastro')}
              style={{ fontWeight: '800', color: CacadorTheme.link }}
            >
              Criar conta exclusiva
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
