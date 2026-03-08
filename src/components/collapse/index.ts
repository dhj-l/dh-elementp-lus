import type { App } from "vue";
import collapseVue from "./collapse.vue";
import collapseItemVue from "./collapseItem.vue";
collapseVue.install = (app:App)=>{
    app.component(collapseVue.name,collapseVue)
}
collapseItemVue.install = (app:App)=>{
    app.component(collapseItemVue.name,collapseItemVue)
}

export default collapseVue;
export {
    collapseItemVue
}
export * from "./type"