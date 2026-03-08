---
title: Switch | Dh-Element
description: Switch 组件的文档
---

# Switch 开关

表示两种相互对立的状态间的切换，多用于触发「开/关」。

## 基础用法

绑定 v-model 到一个 Boolean 类型的变量。 可以使用 **--dh-switch-on-color** 属性与 **--dh-switch-off-color** 属性来设置开关的背景色。

<preview path="../demo/Switch/Basic.vue" title="基础Switch" description="Switch 基础用例"></preview>

## 禁用状态

设置 **disabled** 属性，接受一个 boolean，设置 true 即可禁用。

<preview path="../demo/Switch/Disabled.vue" title="Switch 禁用状态" description="Switch 禁用状态"></preview>

## 不同尺寸

设置 **size** 属性，接受**large / small**，呈现不同的尺寸。

<preview path="../demo/Switch/Size.vue" title="Switch 不同尺寸" description="Switch 不同尺寸"></preview>

## 支持自定义 value 类型

你可以设置 **active-value** 和 **inactive-value** 属性， 它们接受 boolean | string | number 类型的值。
<preview path="../demo/Switch/CustomValue.vue" title="支持自定义 value 类型" description="Switch 支持自定义 value 类型"></preview>

## 文字描述

使用 **active-text** 属性与 **inactive-text** 属性来设置开关的文字描述。

<preview path="../demo/Switch/Text.vue" title="支持文字描述" description="Switch 文字描述"></preview>

## icon 状态

设置 **active-icon** 和 **inactive-icon** 属性， 它们接受 string 类型的值。

<preview path="../demo/Switch/Icon.vue" title="icon 状态" description="Switch icon 状态"></preview>

## API

|      Name      |                      Description                       |             Type              | Default |
| :------------: | :----------------------------------------------------: | :---------------------------: | :-----: |
|     label      |                     选项显示的文字                     |           `string`            |
|     value      |                        选项的值                        |      `string` / `number`      |
|    disabled    |                        是否禁用                        |           `boolean`           |  false  |
|  active-text   |              设置 switch 打开时的文字描述              |           `string`            |         |
| inactive-text  |         设置 switch 的状态为 off 时的文字描述          |           `string`            |
|  active-value  |              设置 switch 状态为 on 时的值              | `string、boolean` 或 `number` |  true   |
| inactive-value |             设置 switch 状态为 off 时的值              | `string、boolean` 或 `number` |  false  |
|      name      |              设置 switch 对应的 name 属性              |           `string`            |         |
|       id       |                    设置 input 的 id                    |           `string`            |         |
|      size      | 设置 switch 的尺寸，可选值为 `large` `small` `default` |           `string`            | default |
|  active-icon   |                设置 switch 打开时的图标                |           `string`            |         |
| inactive-icon  |           设置 switch 的状态为 off 时的图标            |           `string`            |

## 事件

| 事件名称 | 说明                                                                          | 回调参数            |
| :------: | :---------------------------------------------------------------------------- | :------------------ |
|  change  | switch 状态发生变化时的回调函数  |     (e: 'string' / 'boolean' / 'number' ) => void       |

