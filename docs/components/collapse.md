---
title: Collapse | D-Element
description: Collapse组件文档
---
# Collapse 折叠面板
通过折叠面板收纳内容区域
## 基础用法
可同时展开多个面板，面板之间不影响
<preview path="../demo/collapse/collapse.vue" title="Collapse" description="可同时展开多个面板，面板之间不影响"></preview>
## 手风琴效果
每次只能展开一个面板
<preview path="../demo/collapse/collapse2.vue" title="Collapse" description="每次只能展开一个面板"></preview>
## Collapse Attributes
| 参数      | 说明    | 类型      | 可选值       | 默认值   |
|---------- |-------- |---------- |-------------  |-------- |
| model-value / v-model | 当前激活的面板(如果是手风琴模式，绑定值类型需要为`string`，否则为`array`) | `string`/`array` | — | — |
| accordion | 是否手风琴模式 | `boolean` | — | `false` |

## Collapse Item Attributes
| 参数      | 说明    | 类型      | 可选值       | 默认值   |
|---------- |-------- |---------- |-------------  |-------- |
| name | 唯一标志符 | `string`/`number` | — | — |
| title | 面板标题 | `string` | — | — |
| disabled | 是否禁用 | `boolean` | — | `false` |
## Collapse Events
| 事件名称      | 说明    | 回调参数       |
|---------- |-------- |---------- |
| change | 切换面板时触发 | 打开的面板(如果是手风琴模式，参数类型为string，否则为array) |
## Collapse Slot
| name      | 说明    |
|---------- |-------- |
| — | 面板内容 |
## Collapse Item Slot
| name      | 说明    |
|---------- |-------- |
| — | 面板标题 |
| title | 面板标题 |