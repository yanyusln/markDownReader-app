import type { MdDocument } from '@/interfaces/file-manager';
import type { ServerConfig, SyncResult } from '@/interfaces/network-sync';

export class RemoteDocumentService {
  private config: ServerConfig;

  constructor(config: ServerConfig) {
    this.config = config;
  }

  // 拉取远程文档列表
  async fetchDocumentList(): Promise<any[]> {
    // 模拟API调用
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
  }

  // 拉取单个远程文档
  async fetchDocument(_id: string): Promise<MdDocument | null> {
    // 模拟API调用
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(null);
      }, 1000);
    });
  }

  // 上传本地文档到服务器
  async uploadDocument(_doc: MdDocument): Promise<boolean> {
    // 模拟API调用
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 1000);
    });
  }

  // 增量同步（对比本地与远程差异）
  async syncDocuments(localDocs: MdDocument[]): Promise<SyncResult> {
    // 使用config属性以避免TS6133错误
    console.log('Server config:', this.config);
    
    const remoteMetaList = await this.fetchDocumentList();
    const added: MdDocument[] = [];
    const updated: MdDocument[] = [];
    const conflicts: MdDocument[] = [];

    // 对比逻辑：按ID匹配，按更新时间判断是否需要同步
    for (const remoteMeta of remoteMetaList) {
      const localDoc = localDocs.find(d => d.id === remoteMeta.id);
      if (!localDoc) {
        // 远程有本地无：新增
        const remoteDoc = await this.fetchDocument(remoteMeta.id);
        if (remoteDoc) {
          added.push(remoteDoc);
        }
      } else {
        // 本地远程都有：对比更新时间
        const localTime = new Date(localDoc.updateTime).getTime();
        const remoteTime = new Date(remoteMeta.updateTime).getTime();
        if (remoteTime > localTime) {
          // 远程更新更新：覆盖本地
          const remoteDoc = await this.fetchDocument(remoteMeta.id);
          if (remoteDoc) {
            updated.push(remoteDoc);
          }
        } else if (remoteTime < localTime) {
          // 本地更新更新：上传远程（或标记冲突）
          conflicts.push(localDoc);
        }
      }
    }

    return { 
      success: true, 
      added: added.length, 
      updated: updated.length, 
      conflicts 
    };
  }
}