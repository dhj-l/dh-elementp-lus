---
title: Alert | D-Element
description: Alert组件文档
---

# Alert 提示

用于页面中展示重要的提示信息。

## 基础用法

demo Alert 组件提供四种类型，由 type 属性指定，为 `success` , `warning` , `danger` , `info` , 默认值为 `info`。
<preview path="../demo/Alert/alert.vue" title="基础用法" description="按钮的基础用法"></preview>

## 主题

Alert 组件提供了两个不同的主题：`light` 和 `dark`，由 `effect` 属性指定，默认为 `light`。
<preview path="../demo/Alert/alerteffect.vue" title="主题" description="按钮的主题"></preview>

## 不可关闭

Alert 组件提供了 `closable` 属性，设置为 `false` 即可关闭 Alert。
<preview path="../demo/Alert/alertclosable.vue" title="不可关闭" description="按钮的不可关闭"></preview>
| 属性名 | 说明 | 类型 | 默认值 |
| ----------- | ----------------------------------- | ---------------------------------------------------------------- | ------ |
| type | Alert 类型 | `enum` - `'primary'\| 'success'\| 'warning'\| 'danger'\| 'info'` | — |
| effect | 主题样式 | `enum` - `'light'\| 'dark'` | light |
| closable | 是否可以关闭 | `boolean` | true |

