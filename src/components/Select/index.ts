import type { App } from "vue";
import SelectVue from "./Select.vue";
SelectVue.install = (app:App)=>{
    app.component(SelectVue.name,SelectVue)
}
export default SelectVue;
export * from './type'