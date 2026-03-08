import type { App } from "vue"; 
import DropdownVue from "./Dropdown.vue";

DropdownVue.install = (app:App)=>{
    app.component(DropdownVue.name!,DropdownVue)
}

export default DropdownVue;
export * from "./type"