## 一、项目概述

`dh-element-plus` 是一个基于最新版的 Vue 3、TypeScript、Vite 以及其他相关工具封装的 UI 组件库。项目从零开始，封装了多个常用的组件，如 Button、Alert、Dropdown、Form、Icon、Input、Message、Select、Switch、Tooltip 和 Collapse 等。此外，项目还集成了 VitePress 用于文档构建，以及 ESLint 用于代码规范和格式检查。
- ## 二、使用说明

  ### 1. 安装

  ```bash
  npm install @denghongjun/dh-element-plus  
  ## 或者
  pnpm install @denghongjun/dh-element-plus
  ```

  ### 2. 引入

  在 Vue 项目中，你可以通过以下方式引入并使用 `dh-element-plus` 组件：

  ```javascript


  import { createApp } from 'vue';  
  import ElementPlus from '@denghongjun/dh-element-plus';  
  import '@denghongjun/dh-element-plus/dist/style.css'; // 引入样式文件  
  import App from './App.vue';  
    
  const app = createApp(App);  
  app.use(ElementPlus);  
  app.mount('#app');
  ```

  ### 3. 示例

  ```vue
  <template>
    <dh-button type="primary">按钮</dh-button>
  </template>
  ```