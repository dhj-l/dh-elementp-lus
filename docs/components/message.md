---
title: Message | D-Element
description: Message组件文档
---
# Message 消息提示
显示全局消息提示
## 基础用法
从顶部出现，3 秒后自动消失。 注册了一个 createMessage 方法用于调用。 Message 可以接收一个字符串或一个 VNode 作为参数，它会被显示为正文内容。
<preview path="../demo/Message/message.vue"></preview>

## 不同状态
Message 组件提供了四种不同的状态，由 type 属性指定,默认为info。
<preview path="../demo/Message/message-type.vue"></preview>

## 可关闭的消息提示
默认的 Message 是不可以被人工关闭的。 如果你需要手动关闭功能，你可以把 isClose 设置为 true ，Message 拥有可控的 duration， 默认的关闭时间为 3000 毫秒，当把这个属性的值设置为0便表示该消息不会被自动关闭。
<preview path="../demo/Message/message-close.vue"></preview>

## 手动关闭所有消息提示
可以调用 message 模块提供了一个 closeAll() 手动关闭所有实例。
<preview path="../demo/Message/message-closeAll.vue"></preview>

## icon图标
Message 组件提供了一个 icon 属性，默认情况下，Message 会根据不同类型展示不同的图标，你也可以通过这个属性来展示自定义的图标。
<preview path="../demo/Message/message-icon.vue"></preview>
# API
## Message 参数
使用 createMessage 创建信息，它接受一个Object，以下是 Object 中的属性列表。
| 参数      | 说明          | 类型      | 可选值                           | 默认值  |
|-------------|------------------|-------------|--------------------------------  |--------|
| type      | 消息类型，可选值为 `success` `warning` `info` `error` | string  | — | info |
| message      | 消息文字内容 | string  | — | — |
| duration      | 显示时间, 毫秒。设置为 0 则不会自动关闭 | number  | — | 3000 |
| isClose      | 是否显示关闭按钮 | boolean  | — | false |
| icon      | 自定义图标 | string  | — | — |

## Message 方法
调用 Message 会返回一个 Message 实例。如果需要手动关闭实例，可以调用它的 `onDestory` 方法。

| 方法名     | 说明          |
|-------------|------------------|
| onDestory     | 关闭当前的 Message |


