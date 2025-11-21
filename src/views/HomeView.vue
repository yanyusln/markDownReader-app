<template>
  <MainLayout>
    <div 
      class="p-20px max-w-1200px mx-auto bg-white dark:bg-gray-900 transition-colors duration-300"
      :class="{ 'dark': appStore.config.darkMode }"
      :data-theme="appStore.config.darkMode ? 'dark' : 'light'"
    >
      <div class="text-center mb-30px">
        <h1 class="mb-10px text-gray-900 dark:text-white text-2.5rem md:text-3xl">MD文档阅读器</h1>
        <p class="text-gray-600 dark:text-gray-400 text-1.2rem md:text-lg">轻松阅读和管理您的 Markdown 文档</p>
      </div>
      
      <div class="text-center mb-40px">
        <button 
          @click="importFile" 
          class="px-6 py-3 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <i class="mdi mdi-file-import"></i>
          导入文档
        </button>
      </div>
      
      <div class="mt-20px">
        <div v-if="documentList.length > 0" class="documents-section">
          <h2 class="text-gray-900 dark:text-white mb-20px">我的文档</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20px">
            <div 
              v-for="doc in documentList" 
              :key="doc.id" 
              class="border border-gray-200 dark:border-gray-700 rounded-8px p-20px flex items-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:translate-y--2px bg-white dark:bg-gray-800"
              @click="openDocument(doc.id)"
            >
              <div class="text-2rem mr-15px text-blue-500">
                <i class="mdi mdi-file-document-outline"></i>
              </div>
              <div class="document-info flex-1">
                <h3 class="m-0 mb-10px text-gray-900 dark:text-white">{{ doc.title }}</h3>
                <p class="flex gap-15px text-gray-600 dark:text-gray-400 text-0.9em m-0">
                  <span class="flex items-center gap-5px">
                    <i class="mdi mdi-calendar"></i>
                    {{ new Date(doc.updateTime).toLocaleDateString() }}
                  </span>
                  <span class="flex items-center gap-5px">
                    <i class="mdi mdi-weight"></i>
                    {{ formatFileSize(doc.size) }}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-60px px-20px text-gray-600 dark:text-gray-400">
          <i class="mdi mdi-file-document-outline text-4rem mb-20px text-gray-300 dark:text-gray-600"></i>
          <h3 class="text-gray-900 dark:text-white">暂无文档</h3>
          <p>点击上方按钮导入您的第一个 Markdown 文档</p>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useFileStore } from '@/store/files'
import { useAppStore } from '@/store/app'
import { getFileOperator } from '@/services/FileOperator'
import MainLayout from '@/layouts/MainLayout.vue'
import type { MdFileMeta } from '@/interfaces/file-manager'

const fileStore = useFileStore()
const appStore = useAppStore()
const router = useRouter()
const documentList = ref<MdFileMeta[]>([])

onMounted(() => {
  documentList.value = fileStore.documentList
})

const importFile = async () => {
  try {
    const fileOperator = getFileOperator()
    const { content, meta } = await fileOperator.pickFile()
    
    // 保存到存储中
    fileStore.addDocument({
      ...meta,
      content
    })
    
    // 更新文档列表
    documentList.value = fileStore.documentList
  } catch (error) {
    console.error('导入文件失败:', error)
  }
}

const openDocument = (id: string) => {
  router.push(`/reader/${id}`)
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