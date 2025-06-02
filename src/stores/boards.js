import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBoardsStore = defineStore('boards', () => {
  const boards = ref([
    {
      id: 1,
      name: 'Platform Launch',
      columns: [
        { 
          id: 101, 
          name: 'Todo', 
          tasks: [
            { id: 1001, title: 'Build UI for onboarding flow', description: '', subtasks: [] }
          ] 
        },
        { 
          id: 102, 
          name: 'In Progress', 
          tasks: [
            { id: 1002, title: 'Design settings and search pages', description: '', subtasks: [] }
          ] 
        },
        { 
          id: 103, 
          name: 'Done', 
          tasks: [
            { id: 1003, title: 'Conduct 5 wireframe tests', description: '', subtasks: [] }
          ] 
        }
      ]
    },
    {
      id: 2,
      name: 'Marketing Plan',
      columns: [
        { id: 201, name: 'Ideas', tasks: [] }
      ]
    }
  ])

  const selectedBoardId = ref(boards.value[0]?.id || null)

  const selectedBoard = computed(() =>
    boards.value.find(b => b.id === selectedBoardId.value) || null
  )

  function selectBoard(id) {
    if (boards.value.some(b => b.id === id)) {
      selectedBoardId.value = id
    }
  }

  function addBoard(name) {
    const nextId = boards.value.length
      ? Math.max(...boards.value.map(b => b.id)) + 1
      : 1

    boards.value.push({
      id: nextId,
      name,
      columns: []
    })

    selectedBoardId.value = nextId
  }

  function deleteBoard(id) {
    boards.value = boards.value.filter(b => b.id !== id)
    if (selectedBoardId.value === id) {
      selectedBoardId.value = boards.value[0]?.id || null
    }
  }

  function addColumnToBoard(boardId, columnName) {
    const board = boards.value.find(b => b.id === boardId)
    if (board) {
      const existingColumnIds = board.columns.map(c => c.id)
      const nextColumnId = existingColumnIds.length
        ? Math.max(...existingColumnIds) + 1
        : boardId * 100 + 1 // Fallback: keep column ID unique per board

      board.columns.push({
        id: nextColumnId,
        name: columnName,
        tasks: []
      })
    }
  }

  function renameBoard(boardId, newName) {
    const board = boards.value.find(b => b.id === boardId)
    if (board) {
      board.name = newName
    }
  }
  

  function addTask(boardId, taskData) {
    const board = boards.value.find(b => b.id === boardId)
    if (!board) return
    
  
    const column = board.columns.find(col => col.name === taskData.status)
    if (!column) return
    
  
    const taskId = Date.now() + Math.floor(Math.random() * 1000)
    
    column.tasks.push({
      id: taskId,
      title: taskData.title,
      description: taskData.description,
      subtasks: taskData.subtasks.map(text => ({
        title: text,
        completed: false
      }))
    })
  }

  return {
    boards,
    selectedBoardId,
    selectedBoard,
    selectBoard,
    addBoard,
    deleteBoard,
    addColumnToBoard,
    renameBoard,
    addTask 
  }
})
