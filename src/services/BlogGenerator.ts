import type { MdDocument } from '@/interfaces/file-manager';
import { MdProcessor } from '@/services/MdProcessor';

export class BlogGenerator {
  generateBlog(doc: MdDocument): string {
    const processor = new MdProcessor();
    const result = processor.parse(doc.content);
    
    // 生成博客HTML
    const html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${doc.title}</title>
  <style>
    :root {
      --background-color: #ffffff;
      --text-color: #212529;
      --border-color: #dee2e6;
      --code-background: #f6f8fa;
      --blockquote-border: #dfe2e5;
      --table-border: #dfe2e5;
      --table-background: #fff;
      --table-alt-background: #f6f8fa;
    }

    [data-theme="dark"] {
      --background-color: #1e1e1e;
      --text-color: #e0e0e0;
      --border-color: #444;
      --code-background: #2d2d2d;
      --blockquote-border: #555;
      --table-border: #444;
      --table-background: #1e1e1e;
      --table-alt-background: #2d2d2d;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
      line-height: 1.6;
      color: var(--text-color);
      background-color: var(--background-color);
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      transition: background-color 0.3s, color 0.3s;
    }

    header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
    }

    h1 {
      margin-top: 0;
      margin-bottom: 10px;
      font-size: 2.5em;
      font-weight: 600;
      color: var(--text-color);
    }

    time {
      color: #6a737d;
      font-size: 0.9em;
    }

    main {
      font-size: 1.1em;
    }

    /* Markdown 内容样式 */
    .markdown-body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
      font-size: 16px;
      line-height: 1.5;
      word-wrap: break-word;
    }

    .markdown-body::before {
      display: table;
      content: "";
    }

    .markdown-body::after {
      display: table;
      clear: both;
      content: "";
    }

    .markdown-body>*:first-child {
      margin-top: 0 !important;
    }

    .markdown-body>*:last-child {
      margin-bottom: 0 !important;
    }

    .markdown-body a {
      color: #0366d6;
      text-decoration: none;
      background-color: transparent;
    }

    .markdown-body a:hover {
      text-decoration: underline;
    }

    .markdown-body strong {
      font-weight: 600;
    }

    .markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4, .markdown-body h5, .markdown-body h6 {
      margin-top: 24px;
      margin-bottom: 16px;
      font-weight: 600;
      line-height: 1.25;
      color: var(--text-color);
    }

    .markdown-body h1 {
      padding-bottom: 0.3em;
      font-size: 2em;
      border-bottom: 1px solid var(--border-color);
    }

    .markdown-body h2 {
      padding-bottom: 0.3em;
      font-size: 1.5em;
      border-bottom: 1px solid var(--border-color);
    }

    .markdown-body h3 {
      font-size: 1.25em;
    }

    .markdown-body h4 {
      font-size: 1em;
    }

    .markdown-body h5 {
      font-size: 0.875em;
    }

    .markdown-body h6 {
      font-size: 0.85em;
      color: #6a737d;
    }

    .markdown-body p {
      margin-top: 0;
      margin-bottom: 16px;
    }

    .markdown-body ul, .markdown-body ol {
      padding-left: 2em;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .markdown-body ul ul, .markdown-body ul ol, .markdown-body ol ol, .markdown-body ol ul {
      margin-top: 0;
      margin-bottom: 0;
    }

    .markdown-body li {
      word-wrap: break-all;
    }

    .markdown-body li>p {
      margin-top: 16px;
    }

    .markdown-body li+li {
      margin-top: 0.25em;
    }

    .markdown-body code {
      padding: 0.2em 0.4em;
      margin: 0;
      font-size: 85%;
      background-color: var(--code-background);
      border-radius: 3px;
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
    }

    .markdown-body pre {
      padding: 16px;
      overflow: auto;
      font-size: 85%;
      line-height: 1.45;
      background-color: var(--code-background);
      border-radius: 3px;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .markdown-body pre code {
      padding: 0;
      margin: 0;
      overflow: visible;
      font-size: 100%;
      word-wrap: normal;
      background-color: transparent;
      border: 0;
    }

    .markdown-body blockquote {
      padding: 0 1em;
      color: #6a737d;
      border-left: 0.25em solid var(--blockquote-border);
      margin-left: 0;
      margin-right: 0;
      margin-bottom: 16px;
    }

    .markdown-body blockquote>:first-child {
      margin-top: 0;
    }

    .markdown-body blockquote>:last-child {
      margin-bottom: 0;
    }

    .markdown-body table {
      display: block;
      width: 100%;
      overflow: auto;
      border-spacing: 0;
      border-collapse: collapse;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .markdown-body table th {
      font-weight: 600;
    }

    .markdown-body table th, .markdown-body table td {
      padding: 6px 13px;
      border: 1px solid var(--table-border);
    }

    .markdown-body table tr {
      background-color: var(--table-background);
      border-top: 1px solid #c6cbd1;
    }

    .markdown-body table tr:nth-child(2n) {
      background-color: var(--table-alt-background);
    }

    footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid var(--border-color);
      text-align: center;
      color: #6a737d;
      font-size: 0.9em;
    }

    /* 响应式设计 */
    @media (max-width: 768px) {
      body {
        padding: 15px;
        font-size: 0.9em;
      }
      
      h1 {
        font-size: 2em;
      }
    }

    /* 打印样式 */
    @media print {
      body {
        background-color: white;
        color: black;
      }
      
      header {
        border-bottom: 1px solid #000;
      }
    }
  </style>
</head>
<body data-theme="light">
  <header>
    <h1>${doc.title}</h1>
    <time>${new Date(doc.updateTime).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}</time>
  </header>
  <main>
    <div class="markdown-body">
      ${result.html}
    </div>
  </main>
  <footer>
    <p>本文档由 MD 文档阅读器生成</p>
  </footer>
  <script>
    // 添加主题切换支持
    function updateTheme() {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
    }
    
    updateTheme();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateTheme);
  </script>
</body>
</html>
    `;
    
    return html;
  }
}