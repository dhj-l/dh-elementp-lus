import type { App } from "vue";
import InputVue from "./Input.vue";
InputVue.install = (app:App)=>{
    app.component(InputVue.name,InputVue)
}
export default InputVue;
export * from './type'