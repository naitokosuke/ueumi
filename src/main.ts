import { createVaporApp, type VaporComponent } from "vue";
import "./style.css";
import App from "./App.vue";

// Vize は Vapor SFC を VaporComponent として型付けしないのでキャスト
// https://github.com/ubugeeei-prod/vize/issues/13884
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
createVaporApp(App as unknown as VaporComponent).mount("#app");
