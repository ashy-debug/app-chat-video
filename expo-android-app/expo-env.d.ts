declare namespace NodeJS {
  interface ProcessEnv {
    readonly EXPO_PUBLIC_WS_URL?: string;
    readonly NODE_ENV: 'development' | 'production' | 'test';
  }
}

declare var process: {
  env: NodeJS.ProcessEnv;
};
