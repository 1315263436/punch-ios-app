import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.punchclock.app',
  appName: '考勤打卡',
  webDir: 'www',
  server: { androidScheme: 'https' },
  ios: {
    contentInset: 'automatic',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: true,
  },
};

export default config;
