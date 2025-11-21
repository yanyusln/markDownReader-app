export interface MdFileMeta {
  id: string; // 唯一ID(uuid)
  title: string; // 文档标题
  size: number; // 文件大小(byte)
  createTime: string; // 创建时间(ISO格式)
  updateTime: string; // 修改时间(ISO格式)
  tags: string[]; // 标签
  isSample: boolean; // 是否示例文档
  isStarred: boolean; // 是否收藏
}

export interface MdDocument extends MdFileMeta {
  content: string; // MD原文内容
  htmlContent?: string; // 预渲染的HTML内容（可选）
}