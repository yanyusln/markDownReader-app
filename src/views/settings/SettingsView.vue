<template>
  <MainLayout>
    <div 
      class="p-20px max-w-800px mx-auto bg-white dark:bg-gray-900 transition-colors duration-300"
      :class="{ 'dark': appStore.config.darkMode }"
      :data-theme="appStore.config.darkMode ? 'dark' : 'light'"
    >
      <h1 class="text-center mb-30px text-gray-900 dark:text-white">设置</h1>
      
      <div class="bg-white dark:bg-gray-800 rounded-8px p-20px mb-20px shadow-md">
        <h2 class="mt-0 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-10px mb-15px">外观设置</h2>
        <div class="flex justify-between items-center py-15px border-b border-gray-100 dark:border-gray-700">
          <label for="darkMode" class="font-medium text-gray-900 dark:text-white">夜间模式</label>
          <div class="flex items-center">
            <span class="mr-10px text-gray-600 dark:text-gray-400">{{ darkMode ? '开启' : '关闭' }}</span>
            <div 
              class="w-12 h-6 flex items-center bg-gray-300 dark:bg-gray-600 rounded-full p-1 cursor-pointer transition-colors duration-300"
              @click="toggleDarkMode"
            >
              <div 
                class="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300"
                :class="{ 'translate-x-6': darkMode }"
              ></div>
            </div>
          </div>
        </div>
        
        <div class="flex justify-between items-center py-15px">
          <label for="fontSize" class="font-medium text-gray-900 dark:text-white">字体大小</label>
          <div class="flex items-center gap-15px w-200px">
            <input
              id="fontSize"
              v-model="fontSize"
              type="range"
              min="12"
              max="24"
              step="1"
              class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              @change="updateFontSize"
            />
            <span class="min-w-40px text-center font-medium text-gray-900 dark:text-white">{{ fontSize }}px</span>
          </div>
        </div>
      </div>
      
      <div class="bg-white dark:bg-gray-800 rounded-8px p-20px mb-20px shadow-md">
        <h2 class="mt-0 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-10px mb-15px">同步设置</h2>
        <div class="flex justify-between items-center py-15px border-b border-gray-100 dark:border-gray-700">
          <label for="syncEnabled" class="font-medium text-gray-900 dark:text-white">启用同步</label>
          <div class="flex items-center">
            <span class="mr-10px text-gray-600 dark:text-gray-400">{{ syncEnabled ? '开启' : '关闭' }}</span>
            <div 
              class="w-12 h-6 flex items-center bg-gray-300 dark:bg-gray-600 rounded-full p-1 cursor-pointer transition-colors duration-300"
              @click="toggleSync"
            >
              <div 
                class="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300"
                :class="{ 'translate-x-6': syncEnabled }"
              ></div>
            </div>
          </div>
        </div>
        
        <div class="flex justify-between items-center py-15px" v-if="syncEnabled">
          <label for="syncInterval" class="font-medium text-gray-900 dark:text-white">同步间隔（分钟）</label>
          <select
            id="syncInterval"
            v-model="syncInterval"
            class="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            @change="updateSyncInterval"
          >
            <option v-for="interval in [1, 5, 10, 30, 60]" :key="interval" :value="interval">
              {{ interval }}
            </option>
          </select>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAppStore } from '@/store/app'
import MainLayout from '@/layouts/MainLayout.vue'

const appStore = useAppStore()

const darkMode = ref(appStore.config.darkMode)
const fontSize = ref(appStore.config.fontSize)
const syncEnabled = ref(appStore.config.syncEnabled)
const syncInterval = ref(appStore.config.serverConfig.syncInterval)

onMounted(() => {
  // 应用主题
  document.documentElement.setAttribute('data-theme', darkMode.value ? 'dark' : 'light')
})

const toggleDarkMode = () => {
  darkMode.value = !darkMode.value
  appStore.updateConfig({ darkMode: darkMode.value })
  document.documentElement.setAttribute('data-theme', darkMode.value ? 'dark' : 'light')
}

const updateFontSize = () => {
  appStore.updateConfig({ fontSize: fontSize.value })
}

const toggleSync = () => {
  syncEnabled.value = !syncEnabled.value
  appStore.updateConfig({ syncEnabled: syncEnabled.value })
}

const updateSyncInterval = () => {
  appStore.updateConfig({ 
    serverConfig: { 
      ...appStore.config.serverConfig, 
      syncInterval: syncInterval.value 
    } 
  })
}
</script>

<style scoped>
/* 可以添加任何额外的样式 */
</style>