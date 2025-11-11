import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.mytasks",
  appName: "My Tasks",
  webDir: "build",
  plugins: {
    Preferences: {},
  },
  ios: {
    scheme: "My Tasks",
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
