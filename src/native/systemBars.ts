import { SystemBars, SystemBarsStyle } from '@capacitor/core'
import type { Theme } from '@/theme/theme'

/** Light icons over the dark theme, dark icons over the light one. */
export async function matchTheme(theme: Theme) {
  try {
    await SystemBars.setStyle({
      style: theme === 'dark' ? SystemBarsStyle.Dark : SystemBarsStyle.Light,
    })
  } catch (error) {
    console.error('Styling the system bars failed', error)
  }
}
