import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mochii.videochat',
  appName: 'mochii',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
  },
  server: {
    androidScheme: 'https',
    hostname: 'mochii.localhost',
    cleartext: true,
  },
};

export default config;
