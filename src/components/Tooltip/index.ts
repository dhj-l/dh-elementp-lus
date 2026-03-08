import type { App } from "vue";
import TooltipVue from "./Tooltip.vue";
TooltipVue.install = (app:App)=>{
    app.component(TooltipVue.name,TooltipVue)
}
export default TooltipVue;
export * from './type'