import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CacadorGradientButton } from '@/components/cacador/cacador-gradient-button';
import { CacadorTheme } from '@/constants/cacador-theme';

const AREAS = ['Back-end', 'Front-end', 'Full Stack', 'Product Owner'] as const;
const NIVEIS = ['Júnior', 'Pleno', 'Sênior', 'Especialista', 'Lead'] as const;
const IDIOMA_NIVEIS = ['Básico', 'Intermediário', 'Avançado', 'Fluente'] as const;

const PRETENSAO_MIN = 2000;
const PRETENSAO_MAX = 50000;
const PRETENSAO_STEP = 500;

function formatBRL(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

type TechRow = { id: string; nome: string; anos: string };
type ToolRow = { id: string; texto: string };
type AcademicRow = {
  id: string;
  grau: string;
  curso: string;
  instituicao: string;
  status: string;
};
type LanguageRow = { id: string; idioma: string; nivel: (typeof IDIOMA_NIVEIS)[number] };
type ExperienceRow = {
  id: string;
  empresa: string;
  cargo: string;
  inicio: string;
  fim: string;
  atual: boolean;
  resumo: string;
};

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cargo, setCargo] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [githubPortfolio, setGithubPortfolio] = useState('');

  const [selectedAreas, setSelectedAreas] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(AREAS.map((a) => [a, false]))
  );
  const [nivelExperiencia, setNivelExperiencia] = useState<(typeof NIVEIS)[number]>('Pleno');
  const [pretensaoValor, setPretensaoValor] = useState(15000);

  const [techRows, setTechRows] = useState<TechRow[]>([{ id: newId(), nome: '', anos: '' }]);
  const [toolRows, setToolRows] = useState<ToolRow[]>([{ id: newId(), texto: '' }]);

  const [academicRows, setAcademicRows] = useState<AcademicRow[]>([
    { id: newId(), grau: '', curso: '', instituicao: '', status: '' },
  ]);
  const [languageRows, setLanguageRows] = useState<LanguageRow[]>([
    { id: newId(), idioma: '', nivel: 'Intermediário' },
  ]);

  const [experienceRows, setExperienceRows] = useState<ExperienceRow[]>([
    {
      id: newId(),
      empresa: '',
      cargo: '',
      inicio: '',
      fim: '',
      atual: false,
      resumo: '',
    },
  ]);

  const [selectModal, setSelectModal] = useState<{
    title: string;
    options: readonly string[];
    onPick: (v: string) => void;
  } | null>(null);

  const pretensaoLabel = useMemo(() => formatBRL(pretensaoValor), [pretensaoValor]);

  function toggleArea(a: string) {
    setSelectedAreas((p) => ({ ...p, [a]: !p[a] }));
  }

  const inputWrap = useCallback(
    (icon: React.ComponentProps<typeof MaterialIcons>['name'], children: React.ReactNode) => (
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
        <MaterialIcons name={icon} size={22} color={CacadorTheme.textSecondary} />
        <View style={{ flex: 1, marginLeft: 10 }}>{children}</View>
      </View>
    ),
    []
  );

  const label = (t: string) => (
    <Text style={{ fontSize: 11, fontWeight: '700', color: CacadorTheme.textMuted, marginBottom: 8 }}>{t}</Text>
  );

  function openNivelModal() {
    setSelectModal({
      title: 'Nível de experiência geral',
      options: NIVEIS,
      onPick: (v) => setNivelExperiencia(v as (typeof NIVEIS)[number]),
    });
  }

  function openIdiomaNivelModal(rowId: string) {
    setSelectModal({
      title: 'Proficiência',
      options: IDIOMA_NIVEIS,
      onPick: (v) =>
        setLanguageRows((rows) =>
          rows.map((r) => (r.id === rowId ? { ...r, nivel: v as LanguageRow['nivel'] } : r))
        ),
    });
  }

  return (
    <View style={{ flex: 1, backgroundColor: CacadorTheme.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: insets.bottom + 40,
          paddingHorizontal: CacadorTheme.spaceLg,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            paddingTop: insets.top + 8,
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
            gap: 8,
          }}
        >
          <Pressable onPress={() => router.push('/feed/index')} hitSlop={12}>
            <MaterialIcons name="arrow-back" size={24} color={CacadorTheme.text} />
          </Pressable>
          <Text style={{ flex: 1, fontSize: 15, fontWeight: '800', color: CacadorTheme.mintBright }} numberOfLines={1}>
            Caçador de Vagas
          </Text>
          <View style={{ alignItems: 'flex-end', minWidth: 100 }}>
            <Text style={{ fontSize: 10, fontWeight: '800', color: CacadorTheme.mintBright }}>PERFIL 60%</Text>
            <View style={{ marginTop: 6, width: 100, height: 6, borderRadius: 3, backgroundColor: CacadorTheme.inputBg }}>
              <View
                style={{
                  width: '60%',
                  height: '100%',
                  borderRadius: 3,
                  backgroundColor: CacadorTheme.mintBright,
                }}
              />
            </View>
          </View>
        </View>

        <Text style={{ fontSize: 26, fontWeight: '800', color: CacadorTheme.text }}>Configuração Inteligente</Text>
        <Text style={{ marginTop: 10, fontSize: 15, color: CacadorTheme.textSecondary, lineHeight: 22 }}>
          Complete seu perfil para receber matches mais precisos e convites alinhados ao seu nível de senioridade.
        </Text>

        {/* 1. Identidade profissional */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="person-outline" size={20} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              IDENTIDADE PROFISSIONAL (DADOS BÁSICOS)
            </Text>
          </View>
          <View style={{ gap: 14 }}>
            <View>
              {label('NOME COMPLETO')}
              {inputWrap(
                'person-outline',
                <TextInput
                  placeholder="Preenchimento automático / seu nome completo"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={nome}
                  onChangeText={setNome}
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('E-MAIL DE CONTATO')}
              {inputWrap(
                'mail-outline',
                <TextInput
                  placeholder="Melhor e-mail para retornos"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('TELEFONE / WHATSAPP')}
              {inputWrap(
                'phone-android',
                <TextInput
                  placeholder="Com DDD (ex.: 16 99999-9999)"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={telefone}
                  onChangeText={setTelefone}
                  keyboardType="phone-pad"
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('CARGO ATUAL / TÍTULO PROFISSIONAL')}
              {inputWrap(
                'work-outline',
                <TextInput
                  placeholder="Ex.: Software Development Engineer"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={cargo}
                  onChangeText={setCargo}
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('LOCALIZAÇÃO BASE')}
              {inputWrap(
                'place',
                <TextInput
                  placeholder="Cidade e UF (ex.: Ribeirão Preto, SP)"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={localizacao}
                  onChangeText={setLocalizacao}
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('LINKEDIN')}
              {inputWrap(
                'link',
                <TextInput
                  placeholder="https://linkedin.com/in/..."
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={linkedin}
                  onChangeText={setLinkedin}
                  autoCapitalize="none"
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
            <View>
              {label('GITHUB / PORTFÓLIO')}
              {inputWrap(
                'code',
                <TextInput
                  placeholder="URL do GitHub ou portfólio"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={githubPortfolio}
                  onChangeText={setGithubPortfolio}
                  autoCapitalize="none"
                  style={{ fontSize: 16, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
            </View>
          </View>
        </View>

        {/* 2. Direcionamento e senioridade */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="track-changes" size={20} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              DIRECIONAMENTO E SENIORIDADE
            </Text>
          </View>
          <Text style={{ fontSize: 12, color: CacadorTheme.textSecondary, marginBottom: 10 }}>
            Áreas de atuação (multi-seleção)
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {AREAS.map((a) => {
              const on = selectedAreas[a];
              return (
                <Pressable
                  key={a}
                  onPress={() => toggleArea(a)}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 14,
                    borderRadius: 999,
                    backgroundColor: on ? CacadorTheme.mintBright : CacadorTheme.inputBg,
                    borderWidth: on ? 0 : 1,
                    borderColor: CacadorTheme.border,
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '700', color: on ? '#0B0E14' : CacadorTheme.text }}>{a}</Text>
                </Pressable>
              );
            })}
          </View>

          <View
            style={{
              marginTop: 20,
              padding: CacadorTheme.spaceMd,
              borderRadius: CacadorTheme.radiusLg,
              backgroundColor: CacadorTheme.card,
              borderWidth: 1,
              borderColor: CacadorTheme.border,
              gap: 20,
            }}
          >
            <View>
              {label('NÍVEL DE EXPERIÊNCIA GERAL')}
              <Pressable
                onPress={openNivelModal}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: CacadorTheme.inputBg,
                  borderRadius: CacadorTheme.radiusMd,
                  borderWidth: 1,
                  borderColor: CacadorTheme.border,
                  paddingHorizontal: 14,
                  paddingVertical: 14,
                }}
              >
                <Text style={{ fontSize: 16, color: CacadorTheme.text }}>{nivelExperiencia}</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color={CacadorTheme.textSecondary} />
              </Pressable>
            </View>

            <View>
              {label('PRETENSÃO SALARIAL (MENSAL)')}
              <Text style={{ fontSize: 22, fontWeight: '800', color: CacadorTheme.text, marginBottom: 12 }}>
                {pretensaoLabel}
              </Text>
              <Slider
                style={{ width: '100%', height: 44 }}
                minimumValue={PRETENSAO_MIN}
                maximumValue={PRETENSAO_MAX}
                step={PRETENSAO_STEP}
                value={pretensaoValor}
                onValueChange={setPretensaoValor}
                minimumTrackTintColor={CacadorTheme.mintBright}
                maximumTrackTintColor={CacadorTheme.inputBg}
                thumbTintColor={CacadorTheme.mintBright}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
                <Text style={{ fontSize: 11, color: CacadorTheme.textMuted }}>{formatBRL(PRETENSAO_MIN)}</Text>
                <Text style={{ fontSize: 11, color: CacadorTheme.textMuted }}>{formatBRL(PRETENSAO_MAX)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 3. Arsenal técnico */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="build-circle" size={20} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              ARSENAL TÉCNICO (MATCH)
            </Text>
          </View>
          <Text style={{ fontSize: 12, color: CacadorTheme.textSecondary, marginBottom: 10 }}>
            Linguagens e frameworks — tecnologia e tempo de uso
          </Text>
          {techRows.map((row, index) => (
            <View key={row.id} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <View style={{ flex: 1 }}>
                  {index === 0 ? label('TECNOLOGIA') : null}
                  {inputWrap(
                    'memory',
                    <TextInput
                      placeholder="Ex.: Java, Spring"
                      placeholderTextColor={CacadorTheme.textMuted}
                      value={row.nome}
                      onChangeText={(t) =>
                        setTechRows((r) => r.map((x) => (x.id === row.id ? { ...x, nome: t } : x)))
                      }
                      style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                    />
                  )}
                </View>
                <View style={{ width: 100 }}>
                  {index === 0 ? label('ANOS') : null}
                  {inputWrap(
                    'date-range',
                    <TextInput
                      placeholder="4"
                      placeholderTextColor={CacadorTheme.textMuted}
                      value={row.anos}
                      onChangeText={(t) =>
                        setTechRows((r) => r.map((x) => (x.id === row.id ? { ...x, anos: t } : x)))
                      }
                      keyboardType="decimal-pad"
                      style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                    />
                  )}
                </View>
              </View>
              {techRows.length > 1 ? (
                <Pressable
                  onPress={() => setTechRows((r) => r.filter((x) => x.id !== row.id))}
                  style={{ alignSelf: 'flex-end', marginTop: 6 }}
                >
                  <Text style={{ fontSize: 12, color: CacadorTheme.danger }}>Remover</Text>
                </Pressable>
              ) : null}
            </View>
          ))}
          <Pressable
            onPress={() => setTechRows((r) => [...r, { id: newId(), nome: '', anos: '' }])}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}
          >
            <MaterialIcons name="add-circle-outline" size={22} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>Adicionar tecnologia</Text>
          </Pressable>

          <Text style={{ fontSize: 12, color: CacadorTheme.textSecondary, marginTop: 20, marginBottom: 10 }}>
            Ferramentas e metodologias (cloud, Docker, Scrum, etc.)
          </Text>
          {toolRows.map((row, index) => (
            <View key={row.id} style={{ marginBottom: 10 }}>
              {inputWrap(
                'handyman',
                <TextInput
                  placeholder={index === 0 ? 'Ex.: AWS, Docker, Scrum' : 'Outra ferramenta'}
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.texto}
                  onChangeText={(t) =>
                    setToolRows((r) => r.map((x) => (x.id === row.id ? { ...x, texto: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 12 }}
                />
              )}
              {toolRows.length > 1 ? (
                <Pressable
                  onPress={() => setToolRows((r) => r.filter((x) => x.id !== row.id))}
                  style={{ alignSelf: 'flex-end', marginTop: 6 }}
                >
                  <Text style={{ fontSize: 12, color: CacadorTheme.danger }}>Remover</Text>
                </Pressable>
              ) : null}
            </View>
          ))}
          <Pressable
            onPress={() => setToolRows((r) => [...r, { id: newId(), texto: '' }])}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <MaterialIcons name="add-circle-outline" size={22} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>Adicionar linha</Text>
          </Pressable>
        </View>

        {/* 4. Formação e idiomas */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="school" size={20} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              FORMAÇÃO ACADÊMICA E IDIOMAS
            </Text>
          </View>
          {academicRows.map((row) => (
            <View
              key={row.id}
              style={{
                marginBottom: 16,
                padding: CacadorTheme.spaceMd,
                borderRadius: CacadorTheme.radiusLg,
                backgroundColor: CacadorTheme.card,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                gap: 12,
              }}
            >
              {label('GRAU')}
              {inputWrap(
                'menu-book',
                <TextInput
                  placeholder="Bacharelado, Tecnólogo, Pós..."
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.grau}
                  onChangeText={(t) =>
                    setAcademicRows((r) => r.map((x) => (x.id === row.id ? { ...x, grau: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              {label('CURSO')}
              {inputWrap(
                'book',
                <TextInput
                  placeholder="Nome do curso"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.curso}
                  onChangeText={(t) =>
                    setAcademicRows((r) => r.map((x) => (x.id === row.id ? { ...x, curso: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              {label('INSTITUIÇÃO')}
              {inputWrap(
                'apartment',
                <TextInput
                  placeholder="Instituição"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.instituicao}
                  onChangeText={(t) =>
                    setAcademicRows((r) => r.map((x) => (x.id === row.id ? { ...x, instituicao: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              {label('STATUS / DATA')}
              {inputWrap(
                'event',
                <TextInput
                  placeholder="Ex.: Previsão Dez/2026, Concluído 2020"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.status}
                  onChangeText={(t) =>
                    setAcademicRows((r) => r.map((x) => (x.id === row.id ? { ...x, status: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              {academicRows.length > 1 ? (
                <Pressable onPress={() => setAcademicRows((r) => r.filter((x) => x.id !== row.id))}>
                  <Text style={{ fontSize: 12, color: CacadorTheme.danger, textAlign: 'right' }}>Remover formação</Text>
                </Pressable>
              ) : null}
            </View>
          ))}
          <Pressable
            onPress={() =>
              setAcademicRows((r) => [
                ...r,
                { id: newId(), grau: '', curso: '', instituicao: '', status: '' },
              ])
            }
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 20 }}
          >
            <MaterialIcons name="add-circle-outline" size={22} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>Adicionar formação</Text>
          </Pressable>

          <Text style={{ fontSize: 12, color: CacadorTheme.textSecondary, marginBottom: 10 }}>Idiomas</Text>
          {languageRows.map((row) => (
            <View key={row.id} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <View style={{ flex: 1 }}>
                  {label('IDIOMA')}
                  {inputWrap(
                    'translate',
                    <TextInput
                      placeholder="Ex.: Inglês"
                      placeholderTextColor={CacadorTheme.textMuted}
                      value={row.idioma}
                      onChangeText={(t) =>
                        setLanguageRows((r) => r.map((x) => (x.id === row.id ? { ...x, idioma: t } : x)))
                      }
                      style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                    />
                  )}
                </View>
                <View style={{ width: 140 }}>
                  {label('NÍVEL')}
                  <Pressable
                    onPress={() => openIdiomaNivelModal(row.id)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: CacadorTheme.inputBg,
                      borderRadius: CacadorTheme.radiusMd,
                      borderWidth: 1,
                      borderColor: CacadorTheme.border,
                      paddingHorizontal: 10,
                      minHeight: 52,
                    }}
                  >
                    <Text style={{ fontSize: 14, color: CacadorTheme.text }} numberOfLines={1}>
                      {row.nivel}
                    </Text>
                    <MaterialIcons name="arrow-drop-down" size={22} color={CacadorTheme.textSecondary} />
                  </Pressable>
                </View>
              </View>
              {languageRows.length > 1 ? (
                <Pressable onPress={() => setLanguageRows((r) => r.filter((x) => x.id !== row.id))}>
                  <Text style={{ fontSize: 12, color: CacadorTheme.danger, textAlign: 'right', marginTop: 6 }}>
                    Remover idioma
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ))}
          <Pressable
            onPress={() =>
              setLanguageRows((r) => [...r, { id: newId(), idioma: '', nivel: 'Intermediário' }])
            }
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <MaterialIcons name="add-circle-outline" size={22} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>Adicionar idioma</Text>
          </Pressable>
        </View>

        {/* 5. Histórico profissional */}
        <View style={{ marginTop: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MaterialIcons name="history" size={20} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 11, fontWeight: '800', color: CacadorTheme.labelMuted, letterSpacing: 0.8 }}>
              HISTÓRICO PROFISSIONAL
            </Text>
          </View>
          {experienceRows.map((row) => (
            <View
              key={row.id}
              style={{
                marginBottom: 16,
                padding: CacadorTheme.spaceMd,
                borderRadius: CacadorTheme.radiusLg,
                backgroundColor: CacadorTheme.card,
                borderWidth: 1,
                borderColor: CacadorTheme.border,
                gap: 12,
              }}
            >
              {label('EMPRESA')}
              {inputWrap(
                'business',
                <TextInput
                  placeholder="Nome da empresa"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.empresa}
                  onChangeText={(t) =>
                    setExperienceRows((r) => r.map((x) => (x.id === row.id ? { ...x, empresa: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              {label('CARGO')}
              {inputWrap(
                'badge',
                <TextInput
                  placeholder="Seu cargo na empresa"
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.cargo}
                  onChangeText={(t) =>
                    setExperienceRows((r) => r.map((x) => (x.id === row.id ? { ...x, cargo: t } : x)))
                  }
                  style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                />
              )}
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <View style={{ flex: 1 }}>
                  {label('INÍCIO')}
                  {inputWrap(
                    'event-available',
                    <TextInput
                      placeholder="Mês/Ano"
                      placeholderTextColor={CacadorTheme.textMuted}
                      value={row.inicio}
                      onChangeText={(t) =>
                        setExperienceRows((r) => r.map((x) => (x.id === row.id ? { ...x, inicio: t } : x)))
                      }
                      style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                    />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  {label('SAÍDA')}
                  {inputWrap(
                    'event-busy',
                    <TextInput
                      placeholder={row.atual ? 'Atual' : 'Mês/Ano'}
                      placeholderTextColor={CacadorTheme.textMuted}
                      value={row.atual ? 'Atualmente' : row.fim}
                      editable={!row.atual}
                      onChangeText={(t) =>
                        setExperienceRows((r) => r.map((x) => (x.id === row.id ? { ...x, fim: t } : x)))
                      }
                      style={{ fontSize: 15, color: CacadorTheme.text, paddingVertical: 10 }}
                    />
                  )}
                </View>
              </View>
              <Pressable
                onPress={() =>
                  setExperienceRows((r) =>
                    r.map((x) => (x.id === row.id ? { ...x, atual: !x.atual, fim: !x.atual ? x.fim : '' } : x))
                  )
                }
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <MaterialIcons
                  name={row.atual ? 'check-box' : 'check-box-outline-blank'}
                  size={22}
                  color={row.atual ? CacadorTheme.mintBright : CacadorTheme.textMuted}
                />
                <Text style={{ fontSize: 14, color: CacadorTheme.text }}>Atualmente neste cargo</Text>
              </Pressable>
              {label('RESUMO DAS ATIVIDADES')}
              <View
                style={{
                  backgroundColor: CacadorTheme.inputBg,
                  borderRadius: CacadorTheme.radiusMd,
                  borderWidth: 1,
                  borderColor: CacadorTheme.border,
                  paddingHorizontal: 14,
                  minHeight: 100,
                  paddingVertical: 10,
                }}
              >
                <TextInput
                  placeholder="Descreva o que fazia, desafios, stack..."
                  placeholderTextColor={CacadorTheme.textMuted}
                  value={row.resumo}
                  onChangeText={(t) =>
                    setExperienceRows((r) => r.map((x) => (x.id === row.id ? { ...x, resumo: t } : x)))
                  }
                  multiline
                  textAlignVertical="top"
                  style={{ fontSize: 15, color: CacadorTheme.text, lineHeight: 22 }}
                />
              </View>
              {experienceRows.length > 1 ? (
                <Pressable onPress={() => setExperienceRows((r) => r.filter((x) => x.id !== row.id))}>
                  <Text style={{ fontSize: 12, color: CacadorTheme.danger, textAlign: 'right' }}>
                    Remover experiência
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ))}
          <Pressable
            onPress={() =>
              setExperienceRows((r) => [
                ...r,
                {
                  id: newId(),
                  empresa: '',
                  cargo: '',
                  inicio: '',
                  fim: '',
                  atual: false,
                  resumo: '',
                },
              ])
            }
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <MaterialIcons name="add-circle-outline" size={22} color={CacadorTheme.mintBright} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: CacadorTheme.mintBright }}>
              Adicionar experiência
            </Text>
          </Pressable>
        </View>

        <View style={{ marginTop: 28, gap: 14 }}>
          <CacadorGradientButton
            title="Próximo Passo"
            onPress={() => Alert.alert('Perfil', 'Etapa seguinte em breve.')}
            textTone="light"
            rightIcon={<MaterialIcons name="arrow-forward" size={20} color="#FFFFFF" />}
          />
          <Pressable onPress={() => Alert.alert('Rascunho', 'Salvo localmente (mock).')}>
            <Text style={{ textAlign: 'center', fontSize: 15, fontWeight: '600', color: CacadorTheme.textSecondary }}>
              Salvar rascunho e continuar depois
            </Text>
          </Pressable>
        </View>

        <View
          style={{
            marginTop: 16,
            flexDirection: 'row',
            borderRadius: CacadorTheme.radiusLg,
            backgroundColor: CacadorTheme.card,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            overflow: 'hidden',
          }}
        >
          <View style={{ width: 4, backgroundColor: CacadorTheme.mintBright }} />
          <View style={{ flex: 1, padding: CacadorTheme.spaceMd }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: CacadorTheme.text }}>Dica do Caçador</Text>
            <Text style={{ marginTop: 8, fontSize: 14, color: CacadorTheme.textSecondary, lineHeight: 20 }}>
              Perfis com áreas de atuação e pretensão preenchidas recebem até 3× mais convites qualificados.
            </Text>
          </View>
        </View>

        <LinearGradient
          colors={['#1a1f2e', '#0d1118']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            marginTop: 16,
            borderRadius: CacadorTheme.radiusLg,
            padding: CacadorTheme.spaceMd,
            borderWidth: 1,
            borderColor: CacadorTheme.border,
            minHeight: 120,
            justifyContent: 'flex-end',
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.mintBright }}>
            +2.4k vagas abertas hoje para seu perfil
          </Text>
          <Text style={{ marginTop: 6, fontSize: 13, color: CacadorTheme.textMuted }}>Rede exclusiva de curadoria</Text>
        </LinearGradient>
      </ScrollView>

      <Modal visible={selectModal != null} transparent animationType="fade" onRequestClose={() => setSelectModal(null)}>
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.65)',
            justifyContent: 'flex-end',
          }}
          onPress={() => setSelectModal(null)}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: CacadorTheme.card,
              borderTopLeftRadius: CacadorTheme.radiusLg,
              borderTopRightRadius: CacadorTheme.radiusLg,
              paddingBottom: insets.bottom + 16,
              paddingTop: 12,
              maxHeight: '55%',
              borderWidth: 1,
              borderColor: CacadorTheme.border,
            }}
          >
            <View style={{ paddingHorizontal: CacadorTheme.spaceLg, marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: CacadorTheme.text }}>{selectModal?.title}</Text>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {selectModal?.options.map((opt) => (
                <Pressable
                  key={opt}
                  onPress={() => {
                    selectModal.onPick(opt);
                    setSelectModal(null);
                  }}
                  style={{
                    paddingVertical: 16,
                    paddingHorizontal: CacadorTheme.spaceLg,
                    borderTopWidth: 1,
                    borderTopColor: CacadorTheme.border,
                  }}
                >
                  <Text style={{ fontSize: 16, color: CacadorTheme.text }}>{opt}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
