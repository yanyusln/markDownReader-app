import { defineStore } from 'pinia';
import type { MdFileMeta, MdDocument } from '@/interfaces/file-manager';

export const useFileStore = defineStore('files', {
  state: () => ({
    documents: [] as MdDocument[],
    currentDocument: null as MdDocument | null,
    loading: false,
    error: null as string | null
  }),
  
  getters: {
    documentList: (state): MdFileMeta[] => {
      return state.documents.map(doc => {
        // 只返回元数据，不包含实际内容
        const { content, ...meta } = doc;
        return meta;
      });
    },
    
    starredDocuments: (state): MdFileMeta[] => {
      return state.documents
        .filter(doc => doc.isStarred)
        .map(doc => {
          const { content, ...meta } = doc;
          return meta;
        });
    }
  },
  
  actions: {
    addDocument(document: MdDocument) {
      this.documents.push(document);
    },
    
    removeDocument(id: string) {
      const index = this.documents.findIndex(doc => doc.id === id);
      if (index !== -1) {
        this.documents.splice(index, 1);
      }
    },
    
    updateDocument(document: MdDocument) {
      const index = this.documents.findIndex(doc => doc.id === document.id);
      if (index !== -1) {
        this.documents[index] = document;
      }
    },
    
    setCurrentDocument(id: string) {
      const document = this.documents.find(doc => doc.id === id) || null;
      this.currentDocument = document;
    }
  }
});