import { defineStore } from 'pinia';
import type { AppConfig, AppEnv } from '@/interfaces/app-env';

export const useAppStore = defineStore('app', {
  state: () => ({
    config: {
      fontSize: 16,
      darkMode: false,
      syncEnabled: false,
      serverConfig: {
        baseUrl: '',
        authType: 'none',
        syncInterval: 5
      }
    } as AppConfig,
    
    env: {
      platform: 'web',
      isOnline: navigator.onLine,
      version: '1.0.0'
    } as AppEnv
  }),
  
  actions: {
    updateConfig(newConfig: Partial<AppConfig>) {
      this.config = { ...this.config, ...newConfig };
    },
    
    updateEnv(newEnv: Partial<AppEnv>) {
      this.env = { ...this.env, ...newEnv };
    }
  }
});