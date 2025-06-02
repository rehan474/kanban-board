<template>
  <aside class="sidebar">
    <div class="logo">
      <img src="@/assets/logo.svg" alt="Kanban Logo" class="logo-icon" />
      <span class="logo-text">kanban</span>
    </div>

    <h4 class="boards-heading">ALL BOARDS ({{ boards.length }})</h4>

    <ul class="boards-list">
      <li
  v-for="board in boards"
  :key="board.id"
  :class="{ active: board.id === selectedBoardId }"
  @click="selectBoard(board.id)"
>
  <span class="board-item-content">
    <font-awesome-icon :icon="['fas', 'table-columns']" />
    <font-awesome-icon :icon="['fas', 'pencil-alt']" class="edit-icon" />
    <span class="board-name">{{ board.name }}</span>
    
  </span>
</li>

      

      <li class="create-new" @click="createNewBoard">
        <span class="board-item-content">
          <font-awesome-icon :icon="['fas', 'table-columns']" />
          <span class="board-name">+ Create New Board</span>
        </span>
      </li>
    </ul>

    <BoardModal v-if="show" @close="show = false" />
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { useBoardsStore } from '@/stores/boards'
import { storeToRefs } from 'pinia'
import BoardModal from './BoardModal.vue'

const boardsStore = useBoardsStore()
const { boards, selectedBoardId } = storeToRefs(boardsStore)
const { selectBoard } = boardsStore

const show = ref(false)

const createNewBoard = () => {
  show.value = true
}
</script>

<style scoped>


.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  flex: 0 0 260px;
  width: 260px;
  height: 100vh;
  padding: 1.5rem 0 1.5rem 1.5rem;
  background-color: var(--color-bg-sidebar);
  color: var(--color-text-secondary);
  display: flex;
  flex-direction: column;
  z-index: 1000;
}


.logo {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  padding-left: 1.5rem;
}

.logo-icon {
  width: 24px;
  height: 24px;
  margin-right: 0.75rem;
  margin-left: 0;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-text-primary);
}

.boards-heading {
  font-size: 0.75rem;
  text-transform: uppercase;
  margin: 0 0 1rem 0;
  letter-spacing: 1px;
}

.boards-list {
  list-style: none;
  padding: 0;
  margin: 0;
  flex-grow: 1;
}

.boards-list li {
  margin-bottom: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: var(--color-text-primary);
  background-color: transparent;
  transition: background 0.2s, color 0.2s;
  margin-left: -1.5rem;
  padding-left: 2.5rem;
  padding: 0.75rem 1rem 0.75rem 1.5rem;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 9999px;
  border-bottom-right-radius: 9999px;
  width: 80%;
}

.board-item-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.boards-list li.active {
  background-color: var(--color-accent-purple);
  color: #fff;
  font-weight: 600;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 9999px;
  border-bottom-right-radius: 9999px;
  width: 80%;
}

.boards-list li.active .board-item-content svg {
  color: #fff !important;
}

.boards-list li.active .board-name {
  color: #fff;
}


.boards-list li:hover {
  background-color: var(--color-accent-purple);
  color: #fff;
  width: 80%;
}

.boards-list li.create-new {
  color: var(--color-accent-purple);
  font-weight: 600;
  border-radius: 0;
}

.boards-list li.create-new:hover {
  background-color: rgba(99, 95, 199, 0.1);
  color: var(--color-accent-purple);
}
.board-item-content .fa-pencil-alt {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

</style>
