---
title: Tooltip | D-Element
description: Tooltip组件文档
---
# Tooltip文字提示
常用于展示鼠标 `hover` 时的提示信息。
## 基本用法
使用`content`属性来指定提示内容。
<preview path="../demo/Tooltip/tooltip.vue" title="Tooltip" description="基础展示"></preview>
## 位置
由 placement 属性决定展示效果： placement属性值为：[方向]-[对齐位置]；四个方向：`top`、`left`、`right`、`bottom`；三种对齐位置：`start`, `end`，默认为空。
<preview path="../demo/Tooltip/placement.vue" title="Tooltip" description="位置"></preview>
## 触发方式
由 trigger 属性决定触发方式：`hover`、`click`，默认为`hover`。
<preview path="../demo/Tooltip/trigger.vue" title="Tooltip" description="触发方式"></preview>
## 更多内容的文字提示
展示多行文本或者是设置文本内容的格式

用具名 `slot content`，替代tooltip中的`content`属性。
<preview path="../demo/Tooltip/content.vue" title="Tooltip" description="多行文本"></preview>
## 手动触发
由 `visible` 属性决定是否手动触发，默认为`false`。
<preview path="../demo/Tooltip/manual.vue" title="Tooltip" description="手动触发"></preview>
## API
## Attributes
| 参数      | 说明          | 类型      | 可选值                           | 默认值  |
|------------- |-------------- |-------------  |--------------------------------  |-------------  |
| content     | 提示内容       | `string`    | —                              | —                           |
| placement     | 提示框位置     | `string`    | `top` / `top-start` / `top-end` / `bottom` / `bottom-start` / `bottom-end` / `left` / `left-start` / `left-end` / `right` / `right-start` / `right-end`                      | `bottom`                           |
| trigger     | 触发方式     | `string`    | `hover`/`click`                       | `hover`                           |
| disabled     | 是否禁用提示框 | `boolean`    | —                              | `false`                           |
| openDelay     | 打开的时间（毫秒） | `number`    | —                              | 0                           |
| closeDelay     | 关闭的时间（毫秒） | `number`    | —                              | 0                           |
| visible     | 手动控制提示框显示 | `boolean`    | —                              | `false`                           |
| transition     | 定义渐变动画 | `string`    | —                              | `fade`                           |
## Events
| 事件名称     | 说明                           | 回调参数                                     |
| -------------- | ------------------------------ | -------------------------------------------- |
| Tooltip-change         | 当 tooltip 展示/隐藏时被触发                     | `boolean`                                          |
## Slots
| 名称     | 说明                           |
| -------------- | ------------------------------ |
| default         | -                           |
| content         | 气泡内容                           |
## Exposes
| 名称     | 说明                           | type |
| -------------- | ------------------------------ | ---- |
| show        | 展示提示框                           | `()=>void`
| hide         | 隐藏提示框                           | `()=>void`