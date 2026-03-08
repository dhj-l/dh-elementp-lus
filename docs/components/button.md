---
title: Button | D-Element
description: Button组件文档
---

# Button 按钮

常用的操作按钮。

## 基础用法

使用 `type`、`plain`、`round`和`circle`属性来定义 Button 的样式。

<preview path="../demo/Button/Button.vue" title="基础用法" description="按钮的基础用法"></preview>

## 禁用状态

你可以使用 `disabled` 属性来定义按钮是否被禁用。

<preview path="../demo/Button/ButtonDisabled.vue" title="禁用状态" description="按钮的禁用状态"></preview>

## 图标按钮

设置 `icon` 属性即可展示图标按钮。

<preview path="../demo/Button/buttonicon.vue" title="图标按钮" description="带图标的按钮可增强辨识度（有文字）或节省空间（无文字）。"></preview>

## 加载中

设置 `isLoding` 属性即可让按钮处于加载中状态，并显示加载状态图标。
<preview path="../demo/Button/buttonloading.vue" title="加载中" description="点击按钮后进行异步操作，在按钮上显示加载状态。"></preview>

## 不同尺寸

通过 `size` 属性可以设置 Button 的大小。

<preview path="../demo/Button/buttonSize.vue" title="不同尺寸" description="Button 组件提供了除了默认值以外的三种尺寸，可以在不同场景下选择合适的按钮尺寸。"></preview>

### Button Attributes

| 属性名      | 说明                                | 类型                                                             | 默认值 |
| ----------- | ----------------------------------- | ---------------------------------------------------------------- | ------ |
| size        | 尺寸                                | `enum` - `'large'\| 'small'`                                     | —      |
| type        | 类型                                | `enum` - `'primary'\| 'success'\| 'warning'\| 'danger'\| 'info'` | —      |
| plain       | 是否为朴素按钮                      | `boolean`                                                        | false  |
| round       | 是否为圆角按钮                      | `boolean`                                                        | false  |
| circle      | 是否为圆形按钮                      | `boolean`                                                        | false  |
| loading     | 是否为加载中状态                    | `boolean`                                                        | false  |
| disabled    | 按钮是否为禁用状态                  | `boolean`                                                        | false  |
| icon        | 图标组件                      | `string`                                                         | —      |
| autofocus   | 原生 autofocus 属性 `autofocus` | `boolean`                                                        | false  |
| native-type | 原生 type 属性 `type`      | `enum` - `'button'\| 'submit'\| 'reset'`                         | button |
