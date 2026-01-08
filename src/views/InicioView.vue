<template>
    <MenuLateral/>
    <div class="container">
      <div id="conteudo" class="z-depth-1" style="border-radius: 8px;">
        <br><br>
        <h5>BEM VINDO {{ user.usuario.nome }}</h5>
        <div id="tableContainer" style="min-height: 400px;"><div id="tabDados"></div></div>
      </div>
    </div>
</template>
  
  <script>
  // @ is an alias to /src
  import MenuLateral from '@/components/MenuLateral.vue'
  import M from 'materialize-css'
  export default {
    name: 'InicioView',
    data(){
        return{
            user: JSON.parse(sessionStorage.getItem("batata"))
        }
    },
    components: {
      MenuLateral
    },
    methods:
    {
      
    },
    mounted()
    {
      M.AutoInit()
    }
  }
  </script>

  <style scoped>

    #conteudo
    {
      min-height: auto;
      margin-bottom: 1rem;
      overflow-x: auto;
      max-height: 80vh;
      overflow-y: auto;
      padding-left: 3vh;
      padding-right: 3vh;
    }
    #tableContainer
    {
        min-height: auto;          /* remove altura mínima fixa */
        padding-bottom: 2rem;      /* espaço interno abaixo da tabela */
        margin-bottom: 1rem;       /* espaço externo abaixo do container */
        overflow-x: auto;          /* responsivo horizontal */
        max-height: 56vh;   /* ocupa no máximo 80% da altura da tela */
        overflow-y: auto;   /* adiciona scroll vertical se passar disso */
    }
  </style>
  