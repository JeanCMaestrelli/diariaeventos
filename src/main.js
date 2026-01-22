import { createApp,reactive } from 'vue'
import App from './App.vue'
import router from './router'
import 'materialize-css/dist/css/materialize.css'
import 'material-design-icons/iconfont/material-icons.css'
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const app = createApp(App);

// modelo hard code caso horas sejam maiores que o previsto, o valor dobra
const dadosGlobais = reactive([
  { estado: 'PR', funcao: 'operador', codfuncao: 0, horas: 6, valor: 82.09 },
  { estado: 'MG', funcao: 'operador', codfuncao: 0, horas: 6, valor: 75.00 },
  { estado: 'RS', funcao: 'operador', codfuncao: 0, horas: 10, valor: 75.00 },
  { estado: 'PR', funcao: 'coordenador', codfuncao: 1, horas: 6, valor: 110.00 },
  { estado: 'MG', funcao: 'coordenador', codfuncao: 1, horas: 6, valor: 106.25 },
  { estado: 'RS', funcao: 'coordenador', codfuncao: 1, horas: 10, valor: 82.09 },
])

// fornece para toda a aplicação
app.provide('dadosGlobais', dadosGlobais)
  
app.use(router);
app.use(Toast,{
    transition: "Vue-Toastification__fade",
    maxToasts: 20,
    newestOnTop: true,
    timeout: 7000,
    position: "top-center"
  });
app.mount('#app');
