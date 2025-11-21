<template>
  <div 
    class="prose max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-blue-600 hover:prose-a:text-blue-500 dark:prose-a:text-blue-400 dark:hover:prose-a:text-blue-300 transition-colors"
    :class="{
      'prose-sm': fontSize < 16,
      'prose-base': fontSize >= 16 && fontSize < 18,
      'prose-lg': fontSize >= 18 && fontSize < 20,
      'prose-xl': fontSize >= 20
    }"
  >
    <div v-html="displayHtml"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { useAppStore } from '@/store/app'
import { MdProcessor } from '@/services/MdProcessor'
import type { MdDocument } from '@/interfaces/file-manager'

const props = defineProps<{
  content: string
  document?: MdDocument
}>()

const appStore = useAppStore()
const fontSize = ref(appStore.config.fontSize)

// 计算属性：确定要显示的HTML内容
const displayHtml = computed(() => {
  // 如果传入的document对象包含预渲染的HTML，则直接使用
  if (props.document?.htmlContent) {
    return props.document.htmlContent
  }
  
  // 否则实时渲染Markdown内容
  const processor = new MdProcessor()
  const result = processor.parse(props.content)
  return result.html
})

// 监听字体大小变化
watch(() => appStore.config.fontSize, (newSize) => {
  fontSize.value = newSize
})

onMounted(() => {
  // 组件挂载时无需特殊处理
})
</script>

<style scoped>
/* 我们将使用 UnoCSS 的 Typography 插件，但在这里保留一些自定义样式 */
.prose {
  color: var(--un-prose-body);
  max-width: 65ch;
}

.prose :where(h1):not(:where([class~="not-prose"] *)) {
  color: var(--un-prose-headings);
  font-weight: 600;
  margin-bottom: 1rem;
}

.prose :where(p):not(:where([class~="not-prose"] *)) {
  margin-bottom: 1rem;
  line-height: 1.75;
}

.prose :where(a):not(:where([class~="not-prose"] *)) {
  text-decoration: none;
}

.prose :where(a):not(:where([class~="not-prose"] *)):hover {
  text-decoration: underline;
}

.prose :where(code):not(:where([class~="not-prose"] *)) {
  padding: 0.2em 0.4em;
  background-color: rgba(127, 127, 127, 0.1);
  border-radius: 0.25rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

.prose :where(pre):not(:where([class~="not-prose"] *)) {
  overflow-x: auto;
  background-color: #f6f8fa;
  border-radius: 0.25rem;
  padding: 1rem;
  margin-bottom: 1rem;
}

.prose :where(pre):not(:where([class~="not-prose"] *)) code {
  padding: 0;
  background: none;
  font-size: 0.875rem;
  line-height: 1.7142857;
}

.prose :where(blockquote):not(:where([class~="not-prose"] *)) {
  border-left: 0.25rem solid rgba(127, 127, 127, 0.2);
  padding-left: 1rem;
  margin-left: 0;
  margin-bottom: 1rem;
  color: rgba(127, 127, 127, 0.8);
}

.prose :where(ul):not(:where([class~="not-prose"] *)), 
.prose :where(ol):not(:where([class~="not-prose"] *)) {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

.prose :where(li):not(:where([class~="not-prose"] *)) {
  margin-bottom: 0.25rem;
}

.prose :where(table):not(:where([class~="not-prose"] *)) {
  width: 100%;
  margin-bottom: 1rem;
  border-collapse: collapse;
}

.prose :where(th):not(:where([class~="not-prose"] *)),
.prose :where(td):not(:where([class~="not-prose"] *)) {
  padding: 0.5rem;
  border: 1px solid rgba(127, 127, 127, 0.2);
}

/* 夜间模式适配 */
.dark .prose :where(code):not(:where([class~="not-prose"] *)) {
  background-color: rgba(127, 127, 127, 0.2);
}

.dark .prose :where(pre):not(:where([class~="not-prose"] *)) {
  background-color: #2d2d2d;
  color: #f8f8f2;
}

.dark .prose :where(pre):not(:where([class~="not-prose"] *)) code {
  background: none;
  color: inherit;
}

.dark .prose :where(blockquote):not(:where([class~="not-prose"] *)) {
  border-left-color: rgba(127, 127, 127, 0.4);
  color: rgba(127, 127, 127, 0.9);
}

.dark .prose :where(th):not(:where([class~="not-prose"] *)),
.dark .prose :where(td):not(:where([class~="not-prose"] *)) {
  border-color: rgba(127, 127, 127, 0.4);
}

/* Highlight.js 样式 */
.hljs {
  display: block;
  overflow-x: auto;
  padding: 0.5em;
  background: #F0F0F0;
}

.dark .hljs {
  background: #2d2d2d;
}

.hljs,
.hljs-subst {
  color: #444;
}

.dark .hljs,
.dark .hljs-subst {
  color: #f8f8f2;
}

.hljs-comment {
  color: #888888;
}

.hljs-keyword,
.hljs-attribute,
.hljs-selector-tag,
.hljs-meta-keyword,
.hljs-doctag,
.hljs-name {
  font-weight: bold;
}

.hljs-type,
.hljs-string,
.hljs-number,
.hljs-selector-id,
.hljs-selector-class,
.hljs-quote,
.hljs-template-tag,
.hljs-deletion {
  color: #880000;
}

.hljs-title,
.hljs-section {
  color: #880000;
  font-weight: bold;
}

.hljs-regexp,
.hljs-symbol,
.hljs-variable,
.hljs-template-variable,
.hljs-link,
.hljs-selector-attr,
.hljs-selector-pseudo {
  color: #BC6060;
}

.hljs-literal {
  color: #78A960;
}

.hljs-built_in,
.hljs-bullet,
.hljs-code,
.hljs-addition {
  color: #397300;
}

.hljs-meta {
  color: #1f7199;
}

.hljs-meta-string {
  color: #4d99bf;
}

.hljs-emphasis {
  font-style: italic;
}

.hljs-strong {
  font-weight: bold;
}
</style>