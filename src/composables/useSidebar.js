// src/composables/useSidebar.js
import { ref } from 'vue'

export function useSidebar() {
 
  const isCollapsed = ref(false)

  function toggle() {
    isCollapsed.value = !isCollapsed.value
  }

  return { isCollapsed, toggle }
}
