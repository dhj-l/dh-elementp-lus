import type { App } from "vue"; 
import AlertVue from "./Alert.vue";

AlertVue.install = (app:App)=>{
    app.component(AlertVue.name,AlertVue)
}

export default AlertVue;
export * from "./type"