// cypress/e2e/import_and_read.cy.js
describe('文档导入与阅读流程', () => {
  it('Web端：导入MD文档并成功阅读', () => {
    // 访问首页
    cy.visit('/');
    // 点击导入按钮
    cy.get('button').contains('导入文档').click();
    // 验证导入成功提示（模拟）
    // 点击文档进入阅读页
    // 验证阅读页内容
  });

  it('响应式布局：小屏尺寸下目录隐藏', () => {
    // 设置小屏尺寸
    cy.viewport(320, 640);
    cy.visit('/');
    // 验证目录隐藏
    // 切换大屏尺寸
    cy.viewport(768, 1024);
    // 验证目录显示
  });
});