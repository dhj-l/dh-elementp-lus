import type { App } from "vue";
import SwitchVue from "./Switch.vue";
SwitchVue.install = (app:App)=>{
    app.component(SwitchVue.name,SwitchVue)
}
export default SwitchVue;
export * from './type'