import { Capacitor } from '@capacitor/core'

/** Running inside the Android app rather than a browser. */
export const isNativeApp = Capacitor.isNativePlatform()
