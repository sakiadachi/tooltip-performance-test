<script setup lang="ts">
import { onMounted } from 'vue'
import PopoverTooltip from '@/components/popover-tooltip.vue'

const items = Array.from({ length: 2000 }, (_, i) => i + 1)

onMounted(() => {
  document.title = 'HTML popover global attribute'
})
</script>

<template>
  <div class="pa-4">
    <h1 class="mb-4">HTML Popover API Tooltip Examples</h1>

    <section>
      <h2 class="mb-2">Performance Test (1000 items)</h2>
      <div class="d-flex flex-wrap ga-2">
        <button
          v-for="(item, i) in items"
          :key="i"
          type="button"
          class="trigger-btn"
          :data-popover-content="`Tooltip ${item}`"
        >
          Tooltip {{ item }}
        </button>
      </div>
    </section>
  </div>

  <popover-tooltip placement="top"></popover-tooltip>
</template>

<style scoped>
.perf-item {
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: default;
  font-size: 14px;
}
</style>
