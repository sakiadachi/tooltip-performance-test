<script setup lang="ts">
import { onMounted } from 'vue';
const items = Array.from({ length: 2000 }, (_, i) => i + 1)
onMounted(()=> {
  document.title = 'HTML title global attribute'
})
</script>

<template>
  <div class="pa-4">
    <h1 class="mb-4">title Global Attribute Performance Test (2000 elements)</h1>
    <div class="d-flex flex-wrap ga-2">
      <p v-for="n in items" :key="n" :title="`Tooltip ${n}`" class="item">
        {{ n }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.item {
  margin: 0;
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: default;
  font-size: 14px;
}
</style>
