---
title: Dorpdown | D-Element
description: Dorpdown组件文档
---

# Dropdown 下拉菜单

将动作或菜单折叠到下拉菜单中。

## 基本用法

悬停在下拉菜单上以展开更多操作。
<preview path="../demo/Dropdown/Dropdown.vue" title="Dropdown" description="基础展示"></preview>

## 触发方式

由 trigger 属性决定触发方式：`hover`、`click`，默认为`hover`。
<preview path="../demo/Dropdown/trigger.vue" title="Tooltip" description="触发方式"></preview>

## 更多内容的文字提示

展示多行文本或者是设置文本内容的格式

## 手动触发

由 `visible` 属性决定是否手动触发，默认为`false`。
<preview path="../demo/Dropdown/manual.vue" title="Tooltip" description="手动触发"></preview>

## API

## Attributes

| 参数        | 说明               | 类型            | 可选值                                                                                                                                                  | 默认值   |
| ----------- | ------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| menuOptions | 菜单选项           | `MenuOptions[]` | —                                                                                                                                                       | —        |
| placement   | 提示框位置         | `string`        | `top` / `top-start` / `top-end` / `bottom` / `bottom-start` / `bottom-end` / `left` / `left-start` / `left-end` / `right` / `right-start` / `right-end` | `bottom` |
| trigger     | 触发方式           | `string`        | `hover`/`click`                                                                                                                                         | `hover`  |
| disabled    | 是否禁用提示框     | `boolean`       | —                                                                                                                                                       | `false`  |
| openDelay   | 打开的时间（毫秒） | `number`        | —                                                                                                                                                       | 0        |
| closeDelay  | 关闭的时间（毫秒） | `number`        | —                                                                                                                                                       | 0        |
| visible     | 手动控制提示框显示 | `boolean`       | —                                                                                                                                                       | `false`  |
| transition  | 定义渐变动画       | `string`        | —                                                                                                                                                       | `fade`   |

## MenuOptions

| 参数     | 说明           | 类型              | 默认值  |
| -------- | -------------- | ----------------- | ------- |
| lable    | 菜单展示标签   | `string`/`VNode`  | `-`     |
| key      | 菜单唯一标识   | `string`/`number` | `-`     |
| disabled | 是否禁用       | `boolean`         | `false` |
| divider  | 是否显示分割线 | `boolean`         | `false` |

## Events

| 事件名称       | 说明                         | 回调参数 |
| -------------- | ---------------------------- | -------- |
| visible-change | 当 tooltip 展示/隐藏时被触发 | `boolean`      |
| select         | 点击菜单项时触发             | `MenuOption`     |

## Slots

| 名称    | 说明     |
| ------- | -------- |
| default | -        |
| content | 气泡内容 |

## Exposes

| 名称 | 说明       | type       |
| ---- | ---------- | ---------- |
| show | 展示下拉框 | `()=>void` |
| hide | 隐藏下拉框 | `()=>void` |
