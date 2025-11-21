<template>
  <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <!-- 顶部导航栏 -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="max-w-1200px mx-auto px-4 py-3 flex items-center justify-between">
        <h1 class="text-xl font-bold text-blue-600 dark:text-blue-400">MD文档阅读器</h1>
        <nav class="flex space-x-4">
          <router-link 
            to="/" 
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-gray-100 dark:bg-gray-700"
          >
            首页
          </router-link>
          <router-link 
            to="/blog" 
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-gray-100 dark:bg-gray-700"
          >
            博客
          </router-link>
          <router-link 
            to="/settings" 
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-gray-100 dark:bg-gray-700"
          >
            设置
          </router-link>
        </nav>
      </div>
    </header>
    
    <!-- 主要内容区域 -->
    <main class="flex-1">
      <slot></slot>
    </main>
    
    <!-- 页脚 -->
    <footer class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4">
      <div class="max-w-1200px mx-auto px-4 text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>© 2025 MD文档阅读器. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// 主要布局
</script>

<style scoped>
/* 可以添加任何额外的样式 */
</style>