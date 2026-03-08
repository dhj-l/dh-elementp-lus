import type { App } from "vue";
import ButtonVue from "./Button.vue";
ButtonVue.install = (app:App)=>{
    app.component(ButtonVue.name,ButtonVue)
}


export default ButtonVue;
export * from './buttonType'
