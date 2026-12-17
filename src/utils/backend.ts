import {Capacitor} from '@capacitor/core';

export const RENDER_APP_URL = 'https://app-chat-video.onrender.com';

export function getBackendUrl(): string {
  const {hostname, origin, port} = window.location;
  const isLoopback = hostname === 'localhost' || hostname === '127.0.0.1';

  if (isLoopback && port === '3000') {
    return origin;
  }

  if (Capacitor.isNativePlatform() || isLoopback) {
    return RENDER_APP_URL;
  }

  return origin;
}
