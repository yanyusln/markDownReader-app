# MD 文档阅读器

一个基于 Vue 3 + TypeScript + Vite 构建的 Markdown 文档阅读器应用。该应用支持在 Web 和 Android 平台上运行，提供优雅的 Markdown 文档阅读体验。

## 功能特性

- Markdown 文档解析和渲染
- 代码块语法高亮（支持多种编程语言）
- 响应式设计，支持暗黑模式
- 文档目录自动生成和导航
- 文件导入和导出功能
- 博客页面生成
- Android 平台支持（基于 Capacitor）

## 技术栈

- [Vue 3](https://v3.vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，添加了静态类型定义
- [Vite](https://vitejs.dev/) - 快速的构建工具
- [Pinia](https://pinia.vuejs.org/) - Vue 的状态管理库
- [UnoCSS](https://unocss.dev/) - 即时按需原子 CSS 引擎
- [Markdown-it](https://github.com/markdown-it/markdown-it) - Markdown 解析器
- [Highlight.js](https://highlightjs.org/) - 代码语法高亮工具
- [Capacitor](https://capacitorjs.com/) - 跨平台原生运行时

## 安装和使用

### 使用安装脚本

项目包含一个 Windows 批处理脚本用于安装依赖：

```bash
install.bat
```

### 手动安装

或者，您也可以使用 npm 手动安装依赖：

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

### 运行单元测试

```bash
npm run test:unit
```

### 运行端到端测试

```bash
npm run test:e2e
```

## Android 部署详情

本项目使用 [Capacitor](https://capacitorjs.com/) 实现 Android 平台支持。

### 构建 Android 应用

1. 首先构建 Web 项目：
   ```bash
   npm run build
   ```

2. 更新 Capacitor 配置：
   ```bash
   npx cap update
   ```

3. 在 Android Studio 中打开项目：
   ```bash
   npx cap open android
   ```

4. 在 Android Studio 中构建和运行应用

### Android 权限

应用需要以下权限：
- `INTERNET` - 用于网络访问（如果需要加载远程内容）

### Android 配置文件

- **应用 ID**: `com.example.readerapp`
- **应用名称**: `ReaderApp`
- **主 Activity**: `com.example.readerapp.MainActivity`
- **Web 目录**: `dist` (构建后的 Web 文件位置)

### Android 特性支持

- 文件系统访问（通过 `@capacitor/filesystem` 插件）
- 设备信息获取（通过 `@capacitor/device` 插件）
- 本地文件提供者（用于文件共享）

## 项目结构

```
src/
├── components/        # 可复用的 Vue 组件
├── interfaces/        # TypeScript 接口定义
├── layouts/           # 应用布局组件
├── plugins/           # Vue 插件配置
├── router/            # Vue Router 配置
├── services/          # 业务逻辑服务
├── store/             # Pinia 状态管理
├── styles/            # 全局样式文件
├── tests/             # 测试文件
└── views/             # 页面视图组件
```

## 功能模块

### 文档阅读器
- 支持标准 Markdown 语法
- 代码块语法高亮
- 自动生成文档目录
- 平滑滚动和锚点定位

### 博客生成器
- 将 Markdown 文档转换为独立的博客页面
- 支持导出为 HTML 文件
- 响应式设计和暗黑模式支持

### 文件管理
- 本地文件导入和导出
- 文档元数据管理
- 收藏功能

## 支持的平台

- Web 浏览器
- Android 应用（通过 Capacitor）

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。