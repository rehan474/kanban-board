<template>
       <div v-if="show" class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h3>Add New Column</h3>
        <button class="btn-close" @click="$emit('close')">
          <svg width="15" height="15" xmlns="http://www.w3.org/2000/svg">
            <g fill="var(--color-text-secondary)" fill-rule="evenodd">
              <path d="M12.728 0l2.122 2.122L2.122 14.85 0 12.728z"/>
              <path d="M0 2.122L2.122 0 14.85 12.728l-2.122 2.122z"/>
            </g>
          </svg>
        </button>
      </div>

      <input
        v-model="columnName"
        placeholder="e.g. Review"
        class="input-column-name"
        @keyup.enter="submit"
      />
      <div class="actions">
        <button @click="submit" class="btn-create">Add Column</button>
        <button @click="$emit('close')" class="btn-cancel">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: Boolean,
})

const emit = defineEmits(['close', 'submit'])
const columnName = ref('')

function submit() {
  if (!columnName.value.trim()) return
  emit('submit', columnName.value.trim())
  columnName.value = ''
  emit('close')
}
</script>


<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal {
  background: var(--color-bg-sidebar);
  padding: 2rem;
  border-radius: .5rem;
  width: 320px;
  color: var(--color-text-primary);
}
.input-column-name {
  width: 100%;
  padding: .5rem;
  margin: 1rem 0;
  background: #2A2A3F;
  border: 1px solid #3A3A4F;
  border-radius: .25rem;
  color: var(--color-text-primary);
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: .5rem;
}
.btn-create {
  background: var(--color-accent-purple);
  color: var(--color-text-primary);
  padding: .5rem 1rem;
  border: none;
  border-radius: .25rem;
  cursor: pointer;
}
.btn-cancel {
  background: transparent;
  color: var(--color-text-secondary);
  padding: .5rem 1rem;
  border: none;
  cursor: pointer;
}
.btn-create:hover {
  background: #7f54c8;
}
.btn-cancel:hover {
  color: #a0a0a0;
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
