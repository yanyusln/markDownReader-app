import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import type { MdParseOptions, MdParseResult, TocItem } from '@/interfaces/md-processor';
import 'highlight.js/styles/default.css';

export class MdProcessor {
  private md: MarkdownIt;
  
  constructor() {
    this.md = new MarkdownIt({
      html: true,
      linkify: true,
      typographer: true,
      highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return '<pre class="hljs"><code>' +
                   hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
                   '</code></pre>';
          } catch (__) {}
        }
    
        return '<pre class="hljs"><code>' + MarkdownIt().utils.escapeHtml(str) + '</code></pre>';
      }
    });
  }
  
  parse(content: string, _options: MdParseOptions = {
    enableHighlight: true,
    enableMath: false,
    enableTaskList: true
  }): MdParseResult {
    // 生成目录
    const toc: TocItem[] = [];
    const lines = content.split('\n');
    
    lines.forEach(line => {
      const headingMatch = line.match(/^(#{1,6})\s+(.*)/);
      if (headingMatch && headingMatch[1] && headingMatch[2]) {
        const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
        const text = headingMatch[2];
        const id = encodeURIComponent(text.toLowerCase().replace(/\s+/g, '-'));
        
        toc.push({
          id,
          text,
          level
        });
      }
    });
    
    // 解析Markdown为HTML
    let html = this.md.render(content);
    
    // 添加目录锚点
    toc.forEach(item => {
      const headingRegex = new RegExp(`<h${item.level}>(.*?)${item.text}(.*?)</h${item.level}>`, 'gi');
      html = html.replace(
        headingRegex,
        `<h${item.level} id="${item.id}">$1${item.text}$2</h${item.level}>`
      );
    });
    
    return {
      html,
      toc
    };
  }
}