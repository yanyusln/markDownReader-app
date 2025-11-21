// 跨平台文件操作适配器
import { MdProcessor } from '@/services/MdProcessor';
import type { MdDocument } from '@/interfaces/file-manager';

export abstract class FileOperator {
  abstract pickFile(): Promise<{ content: string; meta: any }>;
  abstract exportFile(doc: any): Promise<boolean>;
  abstract getLocalFilePath(id: string): Promise<string | null>;
}

// Web平台实现
export class WebFileOperator extends FileOperator {
  async pickFile(): Promise<{ content: string; meta: any }> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.md,.markdown,.txt';
      
      input.onchange = async (e) => {
        const files = (e.target as HTMLInputElement).files;
        if (!files || files.length === 0) {
          reject(new Error('No file selected'));
          return;
        }
        
        const file = files[0];
        if (!file) {
          reject(new Error('File is undefined'));
          return;
        }
        
        const content = await file.text();
        // 生成HTML内容
        const processor = new MdProcessor();
        const parsedResult = processor.parse(content);
        
        const meta: MdDocument = {
          id: this.generateUUID(),
          title: file.name.replace(/\.(md|markdown|txt)$/, ''),
          size: file.size,
          createTime: new Date().toISOString(),
          updateTime: new Date().toISOString(),
          tags: [],
          isSample: false,
          isStarred: false,
          content,
          htmlContent: parsedResult.html
        };
        resolve({ content, meta });
      };
      
      input.onerror = () => {
        reject(new Error('File selection error'));
      };
      
      input.click();
    });
  }

  async exportFile(doc: any): Promise<boolean> {
    // 创建并下载文件
    const blob = new Blob([doc.content], { type: 'text/markdown; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  }

  async getLocalFilePath(_id: string): Promise<string | null> {
    // Web平台不需要本地文件路径
    return null;
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

// Android平台实现（基于Capacitor）
export class AndroidFileOperator extends FileOperator {
  async pickFile(): Promise<{ content: string; meta: any }> {
    // 模拟Android平台实现
    // 实际实现需要使用@capacitor/filesystem插件
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.md,.markdown,.txt';
      
      input.onchange = async (e) => {
        const files = (e.target as HTMLInputElement).files;
        if (!files || files.length === 0) {
          reject(new Error('No file selected'));
          return;
        }
        
        const file = files[0];
        if (!file) {
          reject(new Error('File is undefined'));
          return;
        }
        
        const content = await file.text();
        // 生成HTML内容
        const processor = new MdProcessor();
        const parsedResult = processor.parse(content);
        
        const meta: MdDocument = {
          id: this.generateUUID(),
          title: file.name.replace(/\.(md|markdown|txt)$/, ''),
          size: file.size,
          createTime: new Date().toISOString(),
          updateTime: new Date().toISOString(),
          tags: [],
          isSample: false,
          isStarred: false,
          content,
          htmlContent: parsedResult.html
        };
        resolve({ content, meta });
      };
      
      input.onerror = () => {
        reject(new Error('File selection error'));
      };
      
      input.click();
    });
  }

  async exportFile(doc: any): Promise<boolean> {
    // 模拟Android平台导出
    // 实际实现需要使用@capacitor/filesystem插件
    const blob = new Blob([doc.content], { type: 'text/markdown; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  }

  async getLocalFilePath(id: string): Promise<string | null> {
    // Android平台返回本地文件路径
    // 实际实现需要使用@capacitor/filesystem插件
    return `/storage/emulated/0/Documents/${id}.md`;
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

// 工厂函数获取适配实例
export const getFileOperator = (): FileOperator => {
  // 检查是否在Android平台上运行
  const isAndroid = navigator.userAgent.includes('Android');
  if (isAndroid) {
    return new AndroidFileOperator();
  }
  return new WebFileOperator();
};