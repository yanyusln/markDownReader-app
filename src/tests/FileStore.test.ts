import { describe, it, expect, vi } from 'vitest';
import { useFileStore } from '@/store/files';
import type { MdDocument } from '@/interfaces/file-manager';

// Mock localStorage
Object.defineProperty(window, 'localStorage', {
  value: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  },
  writable: true,
});

describe('FileStore', () => {
  it('should add document correctly', () => {
    const store = useFileStore();
    const doc: MdDocument = {
      id: 'test-123',
      title: '测试文档',
      size: 100,
      createTime: '2025-01-01T00:00:00.000Z',
      updateTime: '2025-01-01T00:00:00.000Z',
      tags: [],
      isSample: false,
      isStarred: false,
      content: '# 测试文档\n\n这是测试内容'
    };

    store.addDocument(doc);
    expect(store.documents.length).toBe(1);
    expect(store.documents[0]).toEqual(doc);
  });

  it('should remove document correctly', () => {
    const store = useFileStore();
    const doc: MdDocument = {
      id: 'test-123',
      title: '测试文档',
      size: 100,
      createTime: '2025-01-01T00:00:00.000Z',
      updateTime: '2025-01-01T00:00:00.000Z',
      tags: [],
      isSample: false,
      isStarred: false,
      content: '# 测试文档\n\n这是测试内容'
    };

    store.addDocument(doc);
    expect(store.documents.length).toBe(1);

    store.removeDocument('test-123');
    expect(store.documents.length).toBe(0);
  });

  it('should return document list without content', () => {
    const store = useFileStore();
    const doc: MdDocument = {
      id: 'test-123',
      title: '测试文档',
      size: 100,
      createTime: '2025-01-01T00:00:00.000Z',
      updateTime: '2025-01-01T00:00:00.000Z',
      tags: [],
      isSample: false,
      isStarred: false,
      content: '# 测试文档\n\n这是测试内容'
    };

    store.addDocument(doc);
    const list = store.documentList;
    
    expect(list.length).toBe(1);
    if (list[0]) {
      expect(list[0].id).toBe('test-123');
      expect(list[0].title).toBe('测试文档');
      expect((list[0] as any).content).toBeUndefined();
    }
  });
});