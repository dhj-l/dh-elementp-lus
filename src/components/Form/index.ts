import type { App } from "vue";
import FormVue from "./Form.vue";
import FormItemVue from "./FormItem.vue";
FormVue.install = (app:App)=>{
    app.component(FormVue.name,FormVue)
}
FormItemVue.install = (app:App)=>{
    app.component(FormItemVue.name,FormItemVue)
}
export default FormVue;
export {FormItemVue};
export * from  "./type"