import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.z4yross.instagrid',
  appName: 'InstaGrid',
  webDir: 'dist',
  plugins: {
    SystemBars: {
      // The page draws under the status and navigation bars in its own colors and
      // pads itself with env(safe-area-inset-*) (SPEC V59).
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
    },
    CapacitorShareTarget: {
      // The app imports each shared photo and deletes its copy right away.
      cleanupSharedFiles: true,
    },
  },
}

export default config
