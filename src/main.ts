import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { createPinia } from "pinia";
import router from "./router";
import { autoTextarea } from "./composable/autoTextarea";

const app = createApp(App);

const pinia = createPinia();

app
  .directive("auto-textarea", autoTextarea)
  .use(router)
  .use(pinia)
  .mount("#app");
