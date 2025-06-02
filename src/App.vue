<template>
  <div id="app">
    <Sidebar />
    <BoardView />
  </div>
</template>

<style>
#app {
  display: flex;
  height: 100vh;
  background: #121212;
  
}
body{
  margin: 0%;
}

</style>


<script setup>
import Sidebar from './components/Sidebar.vue'
import BoardView from './components/BoardView.vue'
</script>


