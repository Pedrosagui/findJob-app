import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DarkInputField } from '@/components/ui/dark-input-field';
import { GradientButton } from '@/components/ui/gradient-button';
import { DarkUi } from '@/constants/theme';

function SectionTitle({
  icon,
  title,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  title: string;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 }}>
      <MaterialIcons name={icon} size={18} color={DarkUi.textSecondary} />
      <Text
        style={{
          fontSize: 11,
          fontWeight: '700',
          color: DarkUi.textSecondary,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
        }}
      >
        {title}
      </Text>
    </View>
  );
}

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/vagas');
  }

  function handleSalvar() {
    Alert.alert('Sucesso', 'Alterações salvas com sucesso!');
  }

  function handleSair() {
    Alert.alert('Sair da Conta', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => {} },
    ]);
  }

  function handleExcluir() {
    Alert.alert(
      'Excluir Conta',
      'Esta ação é irreversível. Deseja realmente excluir sua conta permanentemente?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => {} },
      ]
    );
  }

  const exibicaoNome = nome.trim() || 'Seu nome';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: DarkUi.background }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: 4,
          paddingBottom: 12,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Pressable
          onPress={goBack}
          hitSlop={12}
          style={({ pressed }) => ({ padding: 8, width: 44, opacity: pressed ? 0.6 : 1 })}
        >
          <MaterialIcons name="arrow-back" size={24} color={DarkUi.text} />
        </Pressable>
        <Text
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: 17,
            fontWeight: '700',
            color: DarkUi.text,
            marginRight: 44,
          }}
        >
          Configurações de Conta
        </Text>
      </View>

      {/* Avatar + nome */}
      <View style={{ alignItems: 'center', paddingTop: 8, paddingBottom: 28 }}>
        <Pressable
          onPress={() => Alert.alert('Foto', 'Alteração de foto em breve.')}
          style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
        >
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 12,
              backgroundColor: DarkUi.surfaceElevated,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: DarkUi.avatarBorder,
            }}
          >
            <MaterialIcons name="person" size={48} color={DarkUi.textSecondary} />
            <View
              style={{
                position: 'absolute',
                right: -4,
                bottom: -4,
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: DarkUi.cameraFab,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: DarkUi.background,
              }}
            >
              <MaterialIcons name="photo-camera" size={18} color="#FFFFFF" />
            </View>
          </View>
        </Pressable>

        <Text style={{ marginTop: 16, fontSize: 18, fontWeight: '700', color: DarkUi.text }}>
          {exibicaoNome}
        </Text>
      </View>

      <View style={{ paddingHorizontal: 16, gap: 20 }}>
        <View style={{ gap: 10 }}>
          <SectionTitle icon="person-outline" title="Dados pessoais" />
          <View
            style={{
              backgroundColor: DarkUi.surface,
              borderRadius: 14,
              padding: 16,
              borderWidth: 1,
              borderColor: DarkUi.border,
              gap: 16,
            }}
          >
            <DarkInputField
              label="Nome completo"
              icon="person-outline"
              placeholder="Seu nome completo"
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
            />
            <DarkInputField
              label="E-mail profissional"
              icon="mail-outline"
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            <DarkInputField
              label="Telefone de contato"
              icon="phone-android"
              placeholder="+55 (00) 00000-0000"
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={{ gap: 10 }}>
          <SectionTitle icon="lock-outline" title="Segurança e acesso" />
          <View
            style={{
              backgroundColor: DarkUi.surface,
              borderRadius: 14,
              padding: 16,
              borderWidth: 1,
              borderColor: DarkUi.border,
            }}
          >
            <DarkInputField
              label="Alterar senha"
              icon="vpn-key"
              placeholder="••••••••••••"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              rightAccessory={
                <Pressable
                  onPress={() => setMostrarSenha((v) => !v)}
                  hitSlop={8}
                  style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: 4 })}
                >
                  <MaterialIcons
                    name={mostrarSenha ? 'visibility-off' : 'visibility'}
                    size={22}
                    color={DarkUi.textSecondary}
                  />
                </Pressable>
              }
            />
          </View>
        </View>

        <View style={{ gap: 14, paddingTop: 8 }}>
          <GradientButton title="Salvar Alterações" onPress={handleSalvar} textTone="dark" />

          <Pressable
            onPress={handleSair}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              paddingVertical: 14,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <MaterialIcons name="logout" size={20} color={DarkUi.text} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: DarkUi.text }}>Sair da Conta</Text>
          </Pressable>

          <Pressable
            onPress={handleExcluir}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, paddingVertical: 8 })}
          >
            <Text
              style={{
                textAlign: 'center',
                fontSize: 11,
                fontWeight: '700',
                color: DarkUi.textMuted,
                textTransform: 'uppercase',
                letterSpacing: 0.8,
              }}
            >
              Excluir conta permanentemente
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
