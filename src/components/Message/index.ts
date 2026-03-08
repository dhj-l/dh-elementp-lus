import type { App } from 'vue'
import MessageVue from './Message.vue'
import { createMessage , closeAll } from './methods'
MessageVue.install = (app: App) => {
    app.component(MessageVue.name!, MessageVue)
}
export default MessageVue
export {
    createMessage,
    closeAll
}
export * from './type'