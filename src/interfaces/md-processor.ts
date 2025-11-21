export interface MdParseOptions {
  enableHighlight: boolean; // 启用代码高亮
  enableMath: boolean; // 启用数学公式
  enableTaskList: boolean; // 启用任务列表
}

export interface MdParseResult {
  html: string; // 渲染后的HTML
  toc: TocItem[]; // 目录结构
}

export interface TocItem {
  id: string; // 锚点ID
  text: string; // 标题文本
  level: 1 | 2 | 3 | 4 | 5 | 6; // 标题层级
}