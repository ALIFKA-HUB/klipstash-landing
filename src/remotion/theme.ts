import type { Theme } from '../types'

export const FONT_SANS = "'Plus Jakarta Sans Variable', system-ui, sans-serif" as const
export const FONT_MONO = "'JetBrains Mono Variable', ui-monospace, monospace" as const

export interface RemotionThemePalette {
  readonly mode: Theme
  readonly bgCanvas: string
  readonly bgSurface: string
  readonly bgSubtle: string
  readonly bgElevated: string
  readonly bgPopupGlass: string
  readonly borderSubtle: string
  readonly borderStrong: string
  readonly textPrimary: string
  readonly textSecondary: string
  readonly textMuted: string
  readonly accent: string
  readonly accentBright: string
  readonly accentSoft: string
  readonly accentBorder: string
  readonly accentText: string
  readonly btnPrimaryBg: string
  readonly btnPrimaryFg: string
  readonly danger: string
  readonly dangerSoft: string
  readonly doneBg: string
  readonly doneBorder: string
  readonly doneText: string
  readonly gridHairline: string
  readonly ambientRim: string
  readonly glassTopHighlight: string
  readonly shadowCard: string
  readonly shadowPopup: string
  readonly keycapTop: string
  readonly keycapBottom: string
  readonly keycapShadow: string
}

/** Studio Reading Dark palette (Obsidian Charcoal, anti-halation). */
export const STUDIO_DARK_PALETTE: RemotionThemePalette = {
  mode: 'dark',
  bgCanvas: '#141416',
  bgSurface: '#1C1C20',
  bgSubtle: '#242429',
  bgElevated: '#242429',
  bgPopupGlass: 'rgba(24, 24, 28, 0.88)',
  borderSubtle: '#2E2E35',
  borderStrong: '#3F3F49',
  textPrimary: '#E8E6E1',
  textSecondary: '#9F9DA6',
  textMuted: '#72707A',
  accent: '#E09132',
  accentBright: '#E8A44F',
  accentSoft: 'rgba(224, 145, 50, 0.14)',
  accentBorder: 'rgba(224, 145, 50, 0.42)',
  accentText: '#EBB063',
  btnPrimaryBg: '#E09132',
  btnPrimaryFg: '#141416',
  danger: '#E26D6D',
  dangerSoft: 'rgba(226, 109, 109, 0.14)',
  doneBg: 'rgba(84, 184, 128, 0.14)',
  doneBorder: 'rgba(84, 184, 128, 0.36)',
  doneText: '#7ED4A3',
  gridHairline: 'rgba(232, 230, 225, 0.04)',
  ambientRim: 'rgba(224, 145, 50, 0.18)',
  glassTopHighlight: 'rgba(255, 255, 255, 0.14)',
  shadowCard: '0 2px 6px rgba(0, 0, 0, 0.36), 0 14px 34px rgba(0, 0, 0, 0.28)',
  shadowPopup: '0 32px 84px rgba(0, 0, 0, 0.65)',
  keycapTop: '#242429',
  keycapBottom: '#18181C',
  keycapShadow: '0 6px 0 #0D0D0F, 0 14px 28px rgba(0, 0, 0, 0.5)'
}

/** Paper Sand Light palette (eye-comfort warm neutral parity). */
export const PAPER_LIGHT_PALETTE: RemotionThemePalette = {
  mode: 'light',
  bgCanvas: '#F4F2EC',
  bgSurface: '#FBFBF9',
  bgSubtle: '#EAE7DF',
  bgElevated: '#FFFFFF',
  bgPopupGlass: 'rgba(251, 251, 249, 0.90)',
  borderSubtle: '#DFDCD2',
  borderStrong: '#CBC6B8',
  textPrimary: '#232220',
  textSecondary: '#65635D',
  textMuted: '#8A867E',
  accent: '#B86B11',
  accentBright: '#E09132',
  accentSoft: 'rgba(184, 107, 17, 0.12)',
  accentBorder: 'rgba(184, 107, 17, 0.38)',
  accentText: '#9A570B',
  btnPrimaryBg: '#9A570B',
  btnPrimaryFg: '#FBFBF9',
  danger: '#C43D3D',
  dangerSoft: 'rgba(196, 61, 61, 0.11)',
  doneBg: 'rgba(34, 134, 82, 0.11)',
  doneBorder: 'rgba(34, 134, 82, 0.34)',
  doneText: '#1F7A4A',
  gridHairline: 'rgba(35, 34, 32, 0.055)',
  ambientRim: 'rgba(184, 107, 17, 0.14)',
  glassTopHighlight: 'rgba(255, 255, 255, 0.82)',
  shadowCard: '0 2px 4px rgba(35, 34, 20, 0.05), 0 12px 28px rgba(35, 34, 32, 0.07)',
  shadowPopup: '0 28px 72px rgba(35, 34, 32, 0.18)',
  keycapTop: '#FBFBF9',
  keycapBottom: '#EAE7DF',
  keycapShadow: '0 6px 0 #CFCAC0, 0 12px 24px rgba(35, 34, 32, 0.14)'
}

export const REMOTION_THEMES: Readonly<Record<Theme, RemotionThemePalette>> = {
  dark: STUDIO_DARK_PALETTE,
  light: PAPER_LIGHT_PALETTE
}

export function getRemotionTheme(theme: Theme): RemotionThemePalette {
  return REMOTION_THEMES[theme]
}

export const getVideoTheme = getRemotionTheme
