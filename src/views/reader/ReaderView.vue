<template>
  <ReaderLayout>
    <div 
      class="flex flex-col md:flex-row min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
      :data-theme="appStore.config.darkMode ? 'dark' : 'light'"
    >
      <!-- 目录 (仅在中等屏幕及以上显示) -->
      <div 
        class="w-full md:w-64 lg:w-80 xl:w-96 border-r border-gray-200 dark:border-gray-700 p-4 hidden md:block flex-shrink-0"
        v-if="toc.length > 0"
      >
        <h3 class="font-bold text-lg mb-4 text-gray-900 dark:text-white">目录</h3>
        <ul class="space-y-1">
          <li 
            v-for="item in toc" 
            :key="item.id"
            :class="[
              'cursor-pointer py-1 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors',
              getItemClass(item.level),
              { 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30': activeHeading === item.id }
            ]"
            @click="scrollTo(item.id)"
          >
            {{ item.text }}
          </li>
        </ul>
      </div>
      
      <!-- 主要内容区域 -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- 文档信息栏 -->
        <div class="border-b border-gray-200 dark:border-gray-700 p-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h1 class="text-xl font-bold text-gray-900 dark:text-white truncate">
              {{ documentTitle }}
            </h1>
            <div class="flex items-center gap-2">
              <button 
                @click="toggleToc"
                class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="切换目录"
              >
                <i class="mdi mdi-format-list-bulleted text-xl"></i>
              </button>
              <button 
                @click="exportDocument"
                class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-1"
                aria-label="导出文档"
              >
                <i class="mdi mdi-export text-xl"></i>
                <span class="hidden sm:inline">导出</span>
              </button>
            </div>
          </div>
        </div>
        
        <!-- 移动端目录抽屉 -->
        <div 
          v-if="showMobileToc && toc.length > 0"
          class="border-b border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800 md:hidden"
        >
          <h3 class="font-bold text-lg mb-3 text-gray-900 dark:text-white">目录</h3>
          <ul class="space-y-1 max-h-40 overflow-y-auto">
            <li 
              v-for="item in toc" 
              :key="item.id"
              :class="[
                'cursor-pointer py-1 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm',
                getItemClass(item.level)
              ]"
              @click="scrollTo(item.id); showMobileToc = false"
            >
              {{ item.text }}
            </li>
          </ul>
        </div>
        
        <!-- Markdown 内容 -->
        <div class="flex-1 overflow-auto">
          <div class="max-w-4xl mx-auto p-4 md:p-6">
            <MarkdownViewer 
              v-if="fileStore.currentDocument" 
              :content="fileStore.currentDocument.content"
              :document="fileStore.currentDocument"
              ref="markdownViewer"
            />
          </div>
        </div>
      </div>
    </div>
  </ReaderLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useFileStore } from '@/store/files'
import { useAppStore } from '@/store/app'
import { MdProcessor } from '@/services/MdProcessor'
import ReaderLayout from '@/layouts/ReaderLayout.vue'
import MarkdownViewer from '@/components/MarkdownViewer.vue'
import type { TocItem } from '@/interfaces/md-processor'

const route = useRoute()
const fileStore = useFileStore()
const appStore = useAppStore()

const toc = ref<TocItem[]>([])
const documentTitle = ref('')
const showMobileToc = ref(false)
const activeHeading = ref('')
const markdownViewer = ref<InstanceType<typeof MarkdownViewer> | null>(null)

// 获取目录项的类名
const getItemClass = (level: number) => {
  switch (level) {
    case 1: return 'font-bold text-gray-900 dark:text-white'
    case 2: return 'font-semibold text-gray-800 dark:text-gray-200'
    case 3: return 'text-gray-700 dark:text-gray-300'
    default: return 'text-gray-600 dark:text-gray-400 text-sm'
  }
}

// 切换移动端目录显示
const toggleToc = () => {
  showMobileToc.value = !showMobileToc.value
}

// 滚动到指定标题
const scrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    activeHeading.value = id
  }
}

// 导出文档
const exportDocument = () => {
  if (fileStore.currentDocument) {
    const blob = new Blob([fileStore.currentDocument.content], { 
      type: 'text/markdown;charset=utf-8' 
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fileStore.currentDocument.title}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
}

// 检测当前可见的标题
const detectVisibleHeading = () => {
  if (toc.value.length === 0) return
  
  const headings = toc.value.map(item => document.getElementById(item.id))
    .filter((element): element is HTMLElement => element !== null)
  
  for (let i = headings.length - 1; i >= 0; i--) {
    const heading = headings[i]
    if (heading) {
      const rect = heading.getBoundingClientRect()
      if (rect.top <= 100) { // 顶部偏移量
        activeHeading.value = heading.id
        return
      }
    }
  }
  
  // 如果没有标题在视口中，则默认为第一个
  activeHeading.value = toc.value[0]?.id || ''
}

// 设置滚动监听器
const setupScrollListener = () => {
  window.addEventListener('scroll', detectVisibleHeading)
}

// 移除滚动监听器
const removeScrollListener = () => {
  window.removeEventListener('scroll', detectVisibleHeading)
}

onMounted(() => {
  const documentId = route.params.id as string
  fileStore.setCurrentDocument(documentId)
  
  if (fileStore.currentDocument) {
    documentTitle.value = fileStore.currentDocument.title
    
    // 生成目录
    const processor = new MdProcessor()
    const result = processor.parse(fileStore.currentDocument.content)
    toc.value = result.toc
    
    // 设置滚动监听
    setupScrollListener()
    
    // 初始化活动标题
    setTimeout(detectVisibleHeading, 100)
  }
})

onBeforeUnmount(() => {
  removeScrollListener()
})
</script>

<style scoped>
/* 可以添加额外的样式 */
</style>