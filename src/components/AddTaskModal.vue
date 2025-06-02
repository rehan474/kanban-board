<template>
  <div v-if="show" class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h3>Add New Task</h3>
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
        v-model="task.title" 
        placeholder="e.g. Take coffee break"
        class="input-field"
      />
      
      <textarea
        v-model="task.description"
        placeholder="Description"
        class="input-field textarea"
      ></textarea>

      <div class="subtasks-container">
        <label class="section-label">Subtasks</label>
        <div v-for="(subtask, index) in task.subtasks" :key="index" class="subtask-item">
          <input 
            v-model="task.subtasks[index]" 
            placeholder="e.g. Make coffee"
            class="input-field"
          />
          <button @click="removeSubtask(index)" class="btn-remove">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M12.8536 2.85355C13.0488 2.65829 13.0488 2.34171 12.8536 2.14645C12.6583 1.95118 12.3417 1.95118 12.1464 2.14645L7.5 6.79289L2.85355 2.14645C2.65829 1.95118 2.34171 1.95118 2.14645 2.14645C1.95118 2.34171 1.95118 2.65829 2.14645 2.85355L6.79289 7.5L2.14645 12.1464C1.95118 12.3417 1.95118 12.6583 2.14645 12.8536C2.34171 13.0488 2.65829 13.0488 2.85355 12.8536L7.5 8.20711L12.1464 12.8536C12.3417 13.0488 12.6583 13.0488 12.8536 12.8536C13.0488 12.6583 13.0488 12.3417 12.8536 12.1464L8.20711 7.5L12.8536 2.85355Z" 
                    fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>
        <button @click="addSubtask" class="btn-secondary">
          + Add New Subtask
        </button>
      </div>

      <div class="status-container">
    <label class="section-label">Status</label>
    <select v-model="task.status" class="input-field select">
      <option v-for="col in currentBoardColumns" :key="col.id" :value="col.name">
        {{ col.name }}
      </option>
    </select>
  </div>

      <button @click="createTask" class="btn-primary">
        Create Task
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps(['show', 'currentBoard', 'columns'])
const emits = defineEmits(['close', 'submit'])

const task = ref({
  title: '',
  description: '',
  subtasks: [],
  status: '' // Initialize as empty string
})

// Properly compute columns for current board
const currentBoardColumns = computed(() => {
  return props.columns || []
})

// Reset form when modal opens and set initial status
watch(() => props.show, (show) => {
  if (show) {
    task.value = {
      title: '',
      description: '',
      subtasks: [],
      status: props.columns.length > 0 ? props.columns[0].name : ''
    }
  }
})

const addSubtask = () => task.value.subtasks.push('')
const removeSubtask = index => task.value.subtasks.splice(index, 1)
const createTask = () => {
  emits('submit', { ...task.value })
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
  padding: 1.5rem;
  border-radius: 0.5rem;
  width: 480px;
  color: var(--color-text-primary);
}

h3 {
  margin: 0 0 1.5rem;
  font-size: 1.125rem;
}

.input-field {
  width: 100%;
  padding: 0.5rem 1rem;
  margin-bottom: 0.75rem;
  background: #2A2A3F;
  border: 1px solid #3A3A4F;
  border-radius: 0.25rem;
  color: var(--color-text-primary);
  font-size: 0.875rem;
  width: 90%;
}

.textarea {
  min-height: 80px;
  resize: vertical;
  width: 90%;
}

.select {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
}

.section-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--color-text-secondary);
}

.subtask-item {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.btn-remove {
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  padding: 0.25rem;
  cursor: pointer;
}

.btn-remove:hover {
  color: var(--color-text-primary);
}

.btn-secondary {
  width: 100%;
  background: rgb(227, 226, 226);
  color: var(--color-accent-purple);
  border: none;
  padding: 0.75rem;
  border-radius: 7rem;
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.btn-secondary:hover {
  background: rgba(130, 143, 163, 0.2);
}

.btn-primary {
  width: 100%;
  background: var(--color-accent-purple);
  color: var(--color-text-primary);
  border: none;
  padding: 0.75rem;
  border-radius: 7rem;
  margin-top: 1rem;
  cursor: pointer;
  font-weight: 500;
}

.btn-primary:hover {
  background: #7f54c8;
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