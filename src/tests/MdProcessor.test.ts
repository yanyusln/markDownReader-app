import { describe, it, expect } from 'vitest';
import { MdProcessor } from '@/services/MdProcessor';

describe('MdProcessor', () => {
  it('should parse basic MD to HTML and generate TOC', () => {
    const processor = new MdProcessor();
    const mdContent = `# 标题1

## 标题2

### 标题3

这是正文`;
    const result = processor.parse(mdContent);
    
    // 验证HTML渲染
    expect(result.html).toContain('<h1 id="标题1">标题1</h1>');
    expect(result.html).toContain('<p>这是正文</p>');
    
    // 验证目录生成
    expect(result.toc.length).toBe(3);
    if (result.toc[0]) {
      expect(result.toc[0].level).toBe(1);
      expect(result.toc[0].text).toBe('标题1');
    }
    if (result.toc[1]) {
      expect(result.toc[1].level).toBe(2);
      expect(result.toc[1].text).toBe('标题2');
    }
  });

  it('should handle empty content', () => {
    const processor = new MdProcessor();
    const mdContent = '';
    const result = processor.parse(mdContent);
    
    expect(result.html).toBe('');
    expect(result.toc.length).toBe(0);
  });

  it('should handle content without headings', () => {
    const processor = new MdProcessor();
    const mdContent = '这是没有标题的正文内容';
    const result = processor.parse(mdContent);
    
    expect(result.html).toContain('<p>这是没有标题的正文内容</p>');
    expect(result.toc.length).toBe(0);
  });
});