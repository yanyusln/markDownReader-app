import type { MdDocument } from './file-manager';

export interface ServerConfig {
  baseUrl: string; // 服务器基础地址
  authType: 'none' | 'token' | 'oauth2'; // 认证类型
  token?: string; // 认证令牌
  syncInterval: number; // 自动同步间隔(分钟)
}

export interface SyncResult {
  success: boolean;
  added: number; // 新增文档数
  updated: number; // 更新文档数
  conflicts: MdDocument[]; // 冲突文档
}