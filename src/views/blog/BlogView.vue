<template>
  <MainLayout>
    <div 
      class="p-20px max-w-1200px mx-auto bg-white dark:bg-gray-900 transition-colors duration-300"
      :class="{ 'dark': appStore.config.darkMode }"
      :data-theme="appStore.config.darkMode ? 'dark' : 'light'"
    >
      <h1 class="text-center mb-10px text-gray-900 dark:text-white">博客生成</h1>
      <div class="text-center mb-30px text-gray-600 dark:text-gray-400">
        <p>选择文档生成独立的博客页面，可导出为HTML文件</p>
      </div>
      
      <div v-if="documentList.length > 0" class="documents-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20px">
        <div 
          v-for="doc in documentList" 
          :key="doc.id" 
          class="border border-gray-200 dark:border-gray-700 rounded-8px p-20px flex justify-between items-center transition-shadow duration-300 hover:shadow-lg bg-white dark:bg-gray-800"
        >
          <div class="document-info mr-15px">
            <h3 class="mt-0 mb-10px text-gray-900 dark:text-white">{{ doc.title }}</h3>
            <p class="text-gray-600 dark:text-gray-400 text-0.9em m-0">
              <span class="mr-15px">
                更新时间: {{ new Date(doc.updateTime).toLocaleString() }}
              </span>
              <span>
                大小: {{ formatFileSize(doc.size) }}
              </span>
            </p>
          </div>
          <div class="document-actions">
            <button 
              @click="generateBlog(doc.id)" 
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              生成博客
            </button>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-40px px-20px text-gray-600 dark:text-gray-400">
        <p>暂无文档，请先导入</p>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useFileStore } from '@/store/files'
import { useAppStore } from '@/store/app'
import { BlogGenerator } from '@/services/BlogGenerator'
import MainLayout from '@/layouts/MainLayout.vue'
import type { MdFileMeta } from '@/interfaces/file-manager'

const fileStore = useFileStore()
const appStore = useAppStore()
const documentList = ref<MdFileMeta[]>([])

onMounted(() => {
  documentList.value = fileStore.documentList
})

const generateBlog = (id: string) => {
  const doc = fileStore.documents.find(d => d.id === id)
  if (doc) {
    const generator = new BlogGenerator()
    const blogHtml = generator.generateBlog(doc)
    
    // 创建并下载博客文件
    const blob = new Blob([blogHtml], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${doc.title}-blog.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
</script>

<style scoped>
/* 可以添加任何额外的样式 */
</style>