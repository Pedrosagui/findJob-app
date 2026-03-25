/**
 * Design system — Caçador de Vagas (dark / mint / gradient)
 * Extraído dos frames Figma (login, feed, status, etc.)
 */

export const CacadorTheme = {
  /** Fundo principal */
  background: '#0B0E14',
  /** Variante login */
  backgroundLogin: '#0B0D17',
  /** Cards e superfícies */
  card: '#161B22',
  cardAlt: '#1C1F2E',
  /** Inputs escuros */
  inputBg: '#0A0C16',
  inputBgAlt: '#0C1222',
  /** Bordas sutis */
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.12)',
  /** Texto */
  text: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#8A94A6',
  labelMuted: '#8E949A',
  /** Destaque mint / neon */
  mint: '#4FD1C5',
  mintBright: '#00F5D4',
  mintAlt: '#48D1CC',
  /** Links e CTAs secundários */
  link: '#4FD1C5',
  /** Gradiente primário (botões) — login / CTAs */
  gradientStart: '#9499E2',
  gradientEnd: '#3E46B1',
  /** Gradiente alternativo (feed / cards de destaque) */
  gradientPurple: '#7C3AED',
  gradientBlue: '#4338CA',
  /** Botão gradiente — texto sobre claro */
  gradientButtonText: '#0F1A3A',
  /** Sombras / glow suave */
  glow: 'rgba(148, 153, 226, 0.35)',
  /** Status */
  danger: '#F87171',
  success: '#4FD1C5',
  /** Card destaque dashboard (Total aplicadas) */
  statusBlue: '#1E2993',
  /** Fundo status (variante) */
  backgroundStatus: '#050810',
  /** Tab bar */
  tabBarBg: '#050810',
  tabInactive: '#64748B',
  tabActive: '#00F5D4',
  /** Radius */
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  /** Espaçamento */
  spaceMd: 16,
  spaceLg: 20,
} as const;

export type CacadorThemeType = typeof CacadorTheme;
