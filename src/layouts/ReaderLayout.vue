<template>
  <div class="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <!-- 顶部导航栏 -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="max-w-1200px mx-auto px-4 py-3 flex items-center">
        <button 
          @click="goBack" 
          class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="返回"
        >
          <i class="mdi mdi-arrow-left text-xl"></i>
        </button>
        <h1 class="ml-4 text-lg font-semibold">文档阅读</h1>
      </div>
    </header>
    
    <!-- 主要内容区域 -->
    <main class="flex-1">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.go(-1)
}
</script>

<style scoped>
/* 可以添加任何额外的样式 */
</style>