import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {

const count = ref(0)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const oddOrEven = computed(() => count.value % 2 === 0 ? 'even' : 'odd')


  return {
    count,
    increment,
    decrement,
    oddOrEven
  }


})
