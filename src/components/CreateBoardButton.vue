<template>
  <button @click="show = true" class="btn-new-board">
    + Create New Board
  </button>

  <BoardModal v-if="show" @close="show = false" />
</template>

<script setup>
import { ref } from 'vue'
import BoardModal from './BoardModal.vue'

const show = ref(false)
</script>

<style scoped>
.btn-new-board {
  margin-top: 1rem;
  width: 100%;
  padding: .75rem;
  background: var(--color-accent-purple);
  color: var(--color-text-primary);
  border: none;
  border-radius: .5rem;
  cursor: pointer;
}
</style>
