import type { App } from "vue";
import IconVue from "./Icon.vue";
IconVue.install = (app:App)=>{
    app.component(IconVue.name,IconVue)
}
export default IconVue;
export * from './type'