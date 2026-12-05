import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.z4yross.instagrid',
  appName: 'InstaGrid',
  // Built with `npm run build:app`, which keeps the web view clear of the system bars.
  webDir: 'dist',
  plugins: {
    SystemBars: {
      insetsHandling: 'native',
      initialViewportFitValueHint: 'contain',
    },
    CapacitorShareTarget: {
      // The app imports each shared photo and deletes its copy right away.
      cleanupSharedFiles: true,
    },
  },
}

export default config
