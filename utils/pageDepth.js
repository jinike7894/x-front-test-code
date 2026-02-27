// App.vue 或 main.js 初始化
// 确保全局变量存在
const app = getApp();
if (app.globalData.pageDepth === undefined) {
  app.globalData.pageDepth = 0;
}

// 每次进入页面时调用
export function initPage() {
  const app = getApp();
  app.globalData.pageDepth++;
  console.log(app.globalData.pageDepth, '当前页面层级');

  history.pushState({ depth: app.globalData.pageDepth }, null, document.URL);
}
