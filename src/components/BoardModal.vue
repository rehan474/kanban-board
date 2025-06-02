<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal">
      <h3>Create New Board</h3>
      <input
        v-model="name"
        placeholder="Board name..."
        class="input-board-name"
      />
      <div class="actions">
        <button @click="create" class="btn-create">Create Board</button>
        <button @click="$emit('close')" class="btn-cancel">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBoardsStore } from '@/stores/boards'

const emit = defineEmits(['close'])
const name = ref('')
const boardsStore = useBoardsStore()

function create() {
  if (!name.value.trim()) return
  boardsStore.addBoard(name.value.trim())
  name.value = ''
  emit('close')
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex; align-items: center; justify-content: center;
}
.modal {
  background: var(--color-bg-sidebar);
  padding: 2rem;
  border-radius: .5rem;
  width: 320px;
  color: var(--color-text-primary);
}
.input-board-name {
  width: 100%; padding: .5rem;
  margin: 1rem 0;
  background: #2A2A3F;
  border: 1px solid #3A3A4F;
  border-radius: .25rem;
  color: var(--color-text-primary);
}
.actions {
  display: flex; justify-content: flex-end;
  gap: .5rem;
}
.btn-create {
  background: var(--color-accent-purple);
  color: var(--color-text-primary);
  padding: .5rem 1rem;
  border: none; border-radius: .25rem;
}
.btn-cancel {
  background: transparent;
  color: var(--color-text-secondary);
  padding: .5rem 1rem;
  border: none;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  position: relative;
}

.btn-close {
  background: transparent;
  border: none;
  padding: 0.25rem;
  cursor: pointer;
  position: absolute;
  right: 0;
  top: 0;
}

.btn-close:hover svg g {
  fill: var(--color-text-primary);
}

.btn-close svg {
  width: 15px;
  height: 15px;
}

</style>
