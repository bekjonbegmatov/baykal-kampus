import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from "./router/index.ts";
import store from "./store/index.js"; // store

// Styles
import '@assets/css/bootstrap.min.css';
import '@assets/css/owl.carousel.min.css';
import '@assets/css/magnific-popup.css';
import '@assets/css/font-awesome.min.css';
import '@assets/css/themify-icons.css';
import '@assets/css/nice-select.css';
import '@assets/css/flaticon.css';
import '@assets/css/gijgo.css';
import '@assets/css/animate.css';
import '@assets/css/slicknav.css';
import '@assets/css/style.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Vendor JS
// import '@assets/js/vendor.js';

createApp(App).use(router).use(store).mount('#app')
