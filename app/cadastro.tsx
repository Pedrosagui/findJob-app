import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DarkInputField } from '@/components/ui/dark-input-field';
import { GradientButton } from '@/components/ui/gradient-button';
import { DarkUi } from '@/constants/theme';

export default function CadastroScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');

  function handleCriarConta() {
    Alert.alert('Cadastro', 'Dados capturados no estado local (MVP).');
  }

  function handleLogin() {
    router.replace('/(tabs)');
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: DarkUi.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 32,
        paddingHorizontal: 20,
      }}
      keyboardShouldPersistTaps="handled"
    >
      {/* Logo + marca */}
      <View style={{ alignItems: 'center', marginBottom: 28 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            marginBottom: 28,
          }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: DarkUi.surfaceElevated,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: DarkUi.border,
            }}
          >
            <MaterialIcons name="public" size={26} color={DarkUi.accent} />
          </View>
          <Text style={{ fontSize: 22, fontWeight: '700', color: DarkUi.text }}>Job Hunter</Text>
        </View>

        <Text
          style={{
            fontSize: 26,
            fontWeight: '700',
            color: DarkUi.text,
            textAlign: 'center',
            lineHeight: 34,
            marginBottom: 12,
          }}
        >
          Vamos encontrar seu novo Emprego.
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: DarkUi.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
            maxWidth: 340,
          }}
        >
          Preencha os detalhes abaixo para criar seu perfil de concierge digital.
        </Text>
      </View>

      {/* Card do formulário */}
      <View
        style={{
          backgroundColor: DarkUi.surface,
          borderRadius: 16,
          padding: 20,
          borderWidth: 1,
          borderColor: DarkUi.border,
          gap: 18,
        }}
      >
        <DarkInputField
          label="Nome completo"
          icon="person-outline"
          placeholder="Como devemos chamar você?"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
          returnKeyType="next"
        />
        <DarkInputField
          label="E-mail profissional"
          icon="mail-outline"
          placeholder="exemplo@empresa.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />
        <DarkInputField
          label="Telefone de contato"
          icon="phone-android"
          placeholder="+55 (00) 00000-0000"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          returnKeyType="next"
        />
        <DarkInputField
          label="Senha de acesso"
          icon="lock-outline"
          placeholder="••••••••••••"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          returnKeyType="done"
        />
      </View>

      <View style={{ marginTop: 24, gap: 20 }}>
        <GradientButton
          title="Criar Conta"
          onPress={handleCriarConta}
          textTone="light"
          rightIcon={<MaterialIcons name="arrow-forward" size={20} color="#FFFFFF" />}
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          <Text style={{ fontSize: 15, color: DarkUi.textSecondary }}>Já possui uma conta?</Text>
          <Pressable
            onPress={handleLogin}
            style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', opacity: pressed ? 0.7 : 1 })}
          >
            <Text style={{ fontSize: 15, fontWeight: '600', color: DarkUi.accent }}>Log in</Text>
            <MaterialIcons name="login" size={18} color={DarkUi.accent} style={{ marginLeft: 4 }} />
          </Pressable>
        </View>
      </View>

      <Text
        style={{
          marginTop: 28,
          fontSize: 12,
          lineHeight: 18,
          color: DarkUi.textMuted,
          textAlign: 'center',
        }}
      >
        Ao clicar em &apos;Criar Conta&apos;, você concorda com nossos{' '}
        <Text style={{ color: DarkUi.textSecondary, fontWeight: '600' }}>Termos de Serviço</Text> e{' '}
        <Text style={{ color: DarkUi.textSecondary, fontWeight: '600' }}>Política de Privacidade</Text>.
        Operamos com o padrão de segurança de concierge digital.
      </Text>
    </ScrollView>
  );
}
