<template>
  <section class="board-container">
    <header class="board-header">
      <h2>{{ boardName }}</h2>
      <div class="header-actions">
        <button class="btn-add-task" @click="showTaskModal = true">+ Add New Task</button>
        <button class="btn-menu" aria-label="More options">
          <svg width="4" height="16" viewBox="0 0 4 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="2" cy="2" r="2" fill="white" />
            <circle cx="2" cy="8" r="2" fill="white" />
            <circle cx="2" cy="14" r="2" fill="white" />
          </svg>
        </button>
      </div>
    </header>
  

    <div class="columns-wrapper">
      <div class="column" v-for="(col, index) in columns" :key="col.id">
        <h4>{{ col.name }} ({{ col.tasks.length }})</h4>
        <!-- ADD TASK CARDS HERE -->
        <div 
          v-for="task in col.tasks" 
          :key="task.id" 
          class="task-card"
        >
          <h5>{{ task.title }}</h5>
          <p>{{ task.description }}</p>
          <div class="subtasks">
            {{ completedSubtasks(task) }} of {{ task.subtasks.length }} subtasks
          </div>
        </div>
      </div>

      <div class="new-column-tile" @click="showColumnModal = true">
        <span class="plus">+ New Column</span>
      </div>
    </div>

    <AddTaskModal
      :show="showTaskModal"
      :currentBoard="board"
      :columns="columns"
      @submit="addTask"
      @close="showTaskModal = false"
    />
   <AddColumnModal
      :show="showColumnModal"
      @submit="addColumn"
      @close="showColumnModal = false"
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import AddTaskModal from '@/components/AddTaskModal.vue'
import AddColumnModal from '@/components/AddColumnModal.vue'
import { useBoardsStore } from '@/stores/boards'

const boardsStore = useBoardsStore()
const board = computed(() => boardsStore.selectedBoard)
const boardName = computed(() => board.value?.name || '')
const columns = computed(() => board.value?.columns || [])

const showTaskModal = ref(false)
const showColumnModal = ref(false)

// ADD THIS HELPER FUNCTION
const completedSubtasks = (task) => {
  return task.subtasks.filter(st => st.completed).length
}

const addTask = (taskData) => {
  if (board.value) {
    boardsStore.addTask(board.value.id, taskData)
  }
  showTaskModal.value = false
}

const addColumn = (name) => {
  if (board.value) {
    boardsStore.addColumnToBoard(board.value.id, name)
  }
  showColumnModal.value = false
}
</script>

<style scoped>
.board-container {
  margin-left: 280px;
  width: calc(100vw - 290px);
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-board-column);
  box-sizing: border-box;
}


.board-header {
  height: 96px;
  position: fixed;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  background-color: var(--color-bg-sidebar);
  width: calc(100vw - 290px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-sizing: border-box;
}


.board-header h2 {
  margin: 0;
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-text-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn-add-task {
  background: var(--color-accent-purple);
  color: var(--color-text-primary);
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 5rem;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-add-task:hover {
  background: #7E86FF;
}

.btn-menu {
  background: transparent;
  border: none;
  padding: 0.25rem;
  cursor: pointer;
}
.btn-menu svg circle {
  opacity: 0.7;
}
.btn-menu:hover svg circle {
  opacity: 1;
}


.columns-wrapper {
  display: flex;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  gap: 24px;
  margin-top: auto;
  padding: 24px;
  box-sizing: border-box;
  height: calc(100vh - 96px); 
}


.column {
  background: var(--color-bg-sidebar);
  border-radius: 0.75rem;
  padding: 1rem;
  min-width: 300px;
  color: white;
}

.new-column-tile {
  min-width: 280px;
  height: 100%;
  background: var(--color-bg-sidebar);
  border: none;
  border-radius: 6px;
  color: #828FA3;
  font-weight: bold;
  cursor: pointer;
  margin-top: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;
  margin-left: auto;
}

.new-column-tile:hover {
  background: rgba(130, 143, 163, 0.2);
}

.plus {
  color: #635fc7;
  font-weight: bold;
}

.task-card {
  background: var(--color-bg-board-column);
  padding: 1rem;
  border-radius: 0.5rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.task-card h5 {
  margin: 0 0 0.5rem;
  color: var(--color-text-primary);
}

.task-card p {
  margin: 0 0 0.5rem;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.subtasks {
  font-size: 0.75rem;
  color: var(--color-text-tertiary);
}
</style> 
