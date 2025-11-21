export interface AppEnv {
  platform: 'web' | 'android'; // 运行平台
  isOnline: boolean; // 网络状态
  version: string; // 应用版本
}

export interface AppConfig {
  fontSize: number; // 基础字体大小(px)
  darkMode: boolean; // 夜间模式
  syncEnabled: boolean; // 是否开启服务器同步
  serverConfig: ServerConfig; // 服务器配置
}

export interface ServerConfig {
  baseUrl: string; // 服务器基础地址
  authType: 'none' | 'token' | 'oauth2'; // 认证类型
  token?: string; // 认证令牌
  syncInterval: number; // 自动同步间隔(分钟)
}