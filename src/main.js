import { createApp } from "vue";
import "./css/style.css";
import "./css/mobile.css";
import App from "./App.vue";
import router from "./router";

createApp(App).use(router).mount("#app");
